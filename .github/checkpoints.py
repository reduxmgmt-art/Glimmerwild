"""Rotate verified release branches with a single atomic push."""
import re
import subprocess
import sys


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def require(ok, reason):
    if not ok:
        sys.exit(reason)


def number(label):
    major, dot, minor = label.partition(".")
    if not dot:
        require(int(major) <= 100, "Expected a dotted version after v100.")
        return int(major)
    return int(major) * 100 + int(minor)


def label(v):
    return str(v) if v < 100 else f"{v // 100}.{v % 100}"


def entries(ref):
    text = git("show", ref + ":CHANGELOG.md")
    matches = re.findall(
        r"^\| v([1-9]\d*(?:\.(?:0|[1-9]\d?))?) \| \[[0-9a-f]+\]\(https://github\.com/reduxmgmt-art/Glimmerwild/commit/([0-9a-f]{40})\)",
        text, re.M)
    versions = [number(v) for v, _ in matches]
    require(len(matches) == 6 and versions == sorted(set(versions), reverse=True),
            "List exactly six distinct checkpoints, newest first.")
    return {number(v): sha for v, sha in matches}


def branch(v):
    return f"refs/heads/release/v{label(v)}"


def rotate():
    target = entries("HEAD")
    current = {}
    refs = {}
    for line in git("ls-remote", "--heads", "origin", "release/v*").splitlines():
        sha, ref = line.split()
        match = re.fullmatch(r"refs/heads/release/v([1-9]\d*(?:\.(?:0|[1-9]\d?))?)", ref)
        if match:
            v = number(match[1])
            require(v not in refs, "Duplicate release branch aliases.")
            current[v] = sha
            refs[v] = ref
    if current == target:
        print("Six verified checkpoints already in place.")
        return
    require(current == entries("HEAD^"), "Remote branches differ from the previous manifest.")
    new, old = max(target), min(current)
    require(new == max(current) + 1 and target == {**{v:s for v,s in current.items() if v != old}, new:target[new]},
            "Only one new release may replace the oldest checkpoint.")
    sha = target[new]
    git("merge-base", "--is-ancestor", sha, "HEAD")
    require(git("rev-parse", sha + ":index.html") == git("rev-parse", "HEAD:index.html"),
            "Archived game differs from main.")
    require(re.search(r"\bbuildVersion=" + str(new) + r"\b", git("show", sha + ":index.html")),
            "Build number mismatch.")
    require(git("ls-remote", "origin", "refs/heads/main").split()[0] == git("rev-parse", "HEAD"),
            "Main has changed.")
    leases = [f"--force-with-lease={refs[old]}:{current[old]}", f"--force-with-lease={branch(new)}:"]
    changes = [f"{sha}:{branch(new)}", f":{refs[old]}"]
    # Rename the legacy v100 checkpoint in the same transaction, preserving its commit.
    if 100 in target and refs.get(100) == "refs/heads/release/v100":
        leases.extend([f"--force-with-lease={refs[100]}:{current[100]}", f"--force-with-lease={branch(100)}:"])
        changes.extend([f"{current[100]}:{branch(100)}", f":{refs[100]}"])
    git("push", "--atomic", *leases, "origin", *changes)
    print(f"Archived v{label(new)} and retired v{label(old)}.")


if __name__ == "__main__":
    rotate()
