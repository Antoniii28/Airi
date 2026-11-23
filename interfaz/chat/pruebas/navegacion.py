"""Navegación entre secciones para las E2E del chat (candidata v2).

Desde la candidata v1 las secciones están en el menú lateral de Paola: si está cerrado, los botones [data-tab] no son
visibles y un clic directo espera 30 s y falla. Esto abre el menú (si hace falta), espera su transición y pulsa la
sección, como lo haría una persona. Mismo criterio que integracion/pruebas/e2e_candidata.py.
"""


def ir(pg, tab, tocar=False):
    pulsar = pg.tap if tocar else pg.click
    if pg.locator("#menu-toggle").is_visible():
        if not pg.evaluate("document.body.classList.contains('menu-abierto')"):
            pg.wait_for_timeout(350); pulsar("#menu-toggle"); pg.wait_for_timeout(350)
        pulsar(f'nav [data-tab="{tab}"]')
    else:
        pulsar(f'[data-tab="{tab}"]')
    pg.wait_for_timeout(450)
