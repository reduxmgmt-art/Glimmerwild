"""Rotate verified release branches with a single atomic push."""
import re
import subprocess
import sys


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def require(ok, reason):
    if not ok:
        sys.exit(reason)


def entries(ref):
    text = git("show", ref + ":CHANGELOG.md")
    matches = re.findall(
        r"^\| v([1-9]\d*) \| \[[0-9a-f]+\]\(https://github\.com/reduxmgmt-art/Glimmerwild/commit/([0-9a-f]{40})\)",
        text, re.M)
    versions = [int(v) for v, _ in matches]
    require(len(matches) == 6 and versions == sorted(set(versions), reverse=True),
            "List exactly six distinct checkpoints, newest first.")
    return {int(v): sha for v, sha in matches}


def branch(v):
    return f"refs/heads/release/v{v}"


def rotate():
    target = entries("HEAD")
    current = {}
    for line in git("ls-remote", "--heads", "origin", "release/v*").splitlines():
        sha, ref = line.split()
        match = re.fullmatch(r"refs/heads/release/v([1-9]\d*)", ref)
        if match:
            current[int(match[1])] = sha
    if current == target:
        print("Six verified checkpoints already in place.")
        return
    require(current == entries("HEAD^"), "Remote branches differ from the previous manifest.")
    new, old = max(target), min(current)
    require(new > max(current) and target == {**{v:s for v,s in current.items() if v != old}, new:target[new]},
            "Only one new release may replace the oldest checkpoint.")
    sha = target[new]
    git("merge-base", "--is-ancestor", sha, "HEAD")
    require(git("rev-parse", sha + ":index.html") == git("rev-parse", "HEAD:index.html"),
            "Archived game differs from main.")
    require(re.search(r"\bbuildVersion=" + str(new) + r"\b", git("show", sha + ":index.html")),
            "Build number mismatch.")
    require(git("ls-remote", "origin", "refs/heads/main").split()[0] == git("rev-parse", "HEAD"),
            "Main has changed.")
    git("push", "--atomic", f"--force-with-lease={branch(old)}:{current[old]}",
        f"--force-with-lease={branch(new)}:", "origin", f"{sha}:{branch(new)}", f":{branch(old)}")
    print(f"Archived v{new} and retired v{old}.")


if __name__ == "__main__":
    rotate()
