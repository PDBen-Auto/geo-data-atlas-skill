# Third-party materials

## Natural Earth

Natural Earth 1:110m Admin 0 countries, retrieved 2026-12-08. The publisher states that its raster and vector data are in the public domain, with permission to use/modify commercially or noncommercially. Attribution is retained as a courtesy.

- Terms: https://www.naturalearthdata.com/about/terms-of-use/
- Source commit: `ca96624a56bd078437bca8184e78163e5039ad19` in https://github.com/nvkelso/natural-earth-vector
- Source file: `geojson/ne_110m_admin_0_countries.geojson`
- Source response SHA-256: `6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f`
- Derived `assets/world.json` SHA-256: `a34b650e8b6f40cf5c065c966cf7f5e3b5531c0d948b3aceaae67adea95a8201`

Derivation keeps ADM0_A3 codes, multilingual names, continent, label coordinates and Polygon/MultiPolygon geometry from the source. No original project vehicle geometry/data was reused. The 177-feature coverage omits small places (including Singapore); inspect supported codes. The source conventions for disputed boundaries and labels are cartographic and not endorsements or a statement of sovereignty. Country numbers are not implied by land coverage. Labels use Natural Earth data and are not guaranteed exhaustive translations.

## Code and teaching data

Generator validation and Canvas interaction derive from the user-owned Geo Data Atlas project, with authorization for this repository. PDBen-Auto attribution retained. Public edition replaces the basemap, excludes the R65 bundle, adds English/Chinese output, explicit metric selection and fictional teaching cases. No external JS, font, image, map-tile service or npm dependency is included. Software rights remain as stated in RIGHTS.md; Natural Earth's public-domain status does not license the software.
