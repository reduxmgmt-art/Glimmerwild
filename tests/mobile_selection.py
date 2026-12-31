"""Run with Chromium against a game URL. Long press via the touch input pipeline."""
import sys
from playwright.sync_api import sync_playwright


def touch(page, selector):
    target = page.locator(selector)
    target.scroll_into_view_if_needed()
    box = target.bounding_box()
    point = dict(x=box['x']+box['width']/2, y=box['y']+box['height']/2)
    if not selector.startswith('#pad'):
        page.mouse.move(point['x']-35, point['y'])
        page.mouse.down()
        page.mouse.move(point['x']+35, point['y'], steps=8)
        page.mouse.up()
        assert not page.evaluate('getSelection().toString()'), selector
    session = page.context.new_cdp_session(page)
    session.send('Input.dispatchTouchEvent', dict(type='touchStart', touchPoints=[point]))
    page.wait_for_timeout(800)
    if selector.startswith('#pad'):
        assert page.evaluate('held.size === 1')
    session.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
    session.detach()
    assert not page.evaluate('getSelection().toString()'), selector


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium')
    page = browser.new_page(is_mobile=True, has_touch=True, reduced_motion='reduce',
                            viewport=dict(width=375, height=667))
    page.goto(sys.argv[1])
    touch(page, '#opening h1')
    page.evaluate('enterCampaign(false)')
    page.wait_for_function('!onTitle && !starting')
    page.evaluate("newGame(true,'boy');delete S.introPage;close();choose('Select a direction', [['Dismiss',close]])")
    assert page.evaluate('!document.fullscreenElement && !document.documentElement.classList.contains("expanded")')
    touch(page, '#panel div:first-child')
    page.locator('#panel button').first.tap()
    page.wait_for_function('!busy')
    touch(page, '#pad button[aria-label=Up]')
    page.wait_for_function('held.size === 0')
    page.set_viewport_size(dict(width=375, height=320))
    page.evaluate('scrollTo(0,0)')
    swipe = page.context.new_cdp_session(page)
    for y in range(270, 50, -20):
        swipe.send('Input.dispatchTouchEvent', dict(type='touchStart' if y==270 else 'touchMove',
                                                    touchPoints=[dict(x=40, y=y)]))
    swipe.send('Input.dispatchTouchEvent', dict(type='touchEnd', touchPoints=[]))
    page.wait_for_function('scrollY > 0',timeout=3000)
    desktop = browser.new_page()
    desktop.goto(sys.argv[1])
    title = desktop.locator('#opening h1').bounding_box()
    y = title['y']+title['height']/2
    desktop.mouse.move(title['x']+4, y)
    desktop.mouse.down()
    desktop.mouse.move(title['x']+title['width']-4, y, steps=12)
    desktop.mouse.up()
    assert desktop.evaluate('getSelection().toString().trim()')
    print('Mobile selection, menu tap, direction hold, scroll and desktop selection passed')
    browser.close()
