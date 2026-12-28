"""Run with python check_site.py [base URL] after installing Playwright."""
import os
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else Path('index.html').resolve().as_uri()


def check(page, width):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
    page.set_default_timeout(4000)
    page.goto(URL + '?lang=en#gallery')
    assert page.locator('html').get_attribute('lang') == 'en'
    for lang in ('uk', 'ru', 'en'):
        page.select_option('#lang', lang)
        assert page.locator('html').get_attribute('lang') == lang
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        if URL.startswith('http'):
            assert page.url.endswith('?lang=' + lang + '#gallery')
    assert page.evaluate('Array.from(document.links).every(a => !a.hash || document.getElementById(a.hash.slice(1)))')
    for group in ('views', 'pins', 'colors', 'surface', 'controls'):
        buttons = page.locator('#' + group + ' button')
        for i in reversed(range(buttons.count())):
            button = buttons.nth(i)
            button.press('Enter')
            assert button.get_attribute('aria-pressed') == 'true'
            for img in page.locator('img').all():
                img.evaluate('el => el.decode()')
    stage = page.locator('#stage')
    stage.evaluate('el => el.scrollIntoView({block:"center"})')
    box = stage.bounding_box()
    x, y = box['x'], box['y'] + box['height'] * .8
    page.mouse.move(x + box['width'] * .8, y)
    page.mouse.down()
    page.mouse.move(x + 30, y, steps=6)
    page.mouse.up()
    assert page.locator('#stage img').get_attribute('src') == 'side.webp'
    assert page.locator('#caption p:visible').count() == 1
    page.locator('#screens').evaluate('el => el.scrollIntoView({block:"center"})')
    page.locator('#screens span').first.drag_to(page.locator('#screens button').last)
    assert 'Windows' in page.inner_text('#status')
    page.locator('#screens button').first.tap()
    assert 'macOS' in page.inner_text('#status')
    page.locator('summary').press('Enter')
    assert page.locator('details[open]').count() == 1
    assert not errors, errors
    print(width, 'OK')


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
        for width in (320, 390, 805, 1440):
            tab = browser.new_page(viewport={'width': width, 'height': 850},
                                   has_touch=True, reduced_motion='reduce')
            check(tab, width)
            tab.close()
        browser.close()
