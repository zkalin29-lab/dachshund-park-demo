# Asset credits

Third-party assets used by the game, with their licenses. Add a row for every downloaded file,
with the source page, the author, the license and the date it was checked (see design/031-free-sources.md).

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| textures/real/clay-tiles.jpg | [Clay Roof Tiles 02](https://polyhaven.com/a/clay_roof_tiles_02), 1k diffuse, converted to a greyscale detail map by tools/detail-maps.py | Amal Kumar | CC0 | 20 Dec 2026 |
| textures/real/roofing.jpg | [Bitumen](https://polyhaven.com/a/bitumen), 1k diffuse, converted as above | Rob Tuytel | CC0 | 20 Dec 2026 |
| textures/real/plaster.jpg | [White Stucco 02](https://polyhaven.com/a/white_stucco_02), 1k diffuse, converted as above | Dimitrios Savva | CC0 | 20 Dec 2026 |

Procedural textures in models/detail.js, dog.js and the rest of the code are made in code by
this project and are not third-party assets. three.js (vendor/) is MIT, © three.js authors.

## People

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| tools/blender/bodies/man, woman, elder, child.glb (patterns to build over, not in the game) | [MakeHuman base mesh and shape targets](https://github.com/makehumancommunity/mpfb2), put on our skeleton by tools/blender/real_bodies.py | MakeHuman community | CC0 (LICENSE.ASSETS.md) | 30 Dec 2026 |
| models/prop_fine_statues.glb | Project-built sculpture and rock models; posed and reduced man/elder patterns above | MakeHuman community (CC0 patterns), project (sculpture models) | CC0 patterns, original project work | 30 Dec 2026 |

## Animation

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| clips Talk, SitDown, SitTalk and StandUp in models/person_*.glb | [Universal Animation Library, Standard](https://quaternius.itch.io/universal-animation-library), fitted to our skeleton by tools/people-clips.py | Quaternius | CC0 (the pack's License.txt) | 23 Dec 2026 |

## Sky

Sky photographs for the real look's image-based light (real/light.js). All three are CC0 from
Poly Haven, downloaded as the 1k .hdr on 20 Dec 2026 and rebuilt by `tools/sky/make.py` at 1024x512:
turned so the sun side is at u = 0.5, lower half replaced by a flat ground
bounce colour, brightness scaled so the sky half gives a white upward card radiance 1; the clear
sky's sun disc and aureole (16° around it) are flattened to the brightness of the sky beside them.

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| sky/clear.hdr (549 KB) | https://polyhaven.com/a/qwantani_afternoon_puresky | Greg Zaal (photography), Jarod Guest (processing) | CC0 | 2026-12-20 |
| sky/overcast.hdr (724 KB) | https://polyhaven.com/a/kloofendal_overcast_puresky | Greg Zaal | CC0 | 2026-12-20 |
| sky/dusk.hdr (748 KB) | https://polyhaven.com/a/qwantani_dusk_2_puresky | Greg Zaal (photography), Jarod Guest (processing) | CC0 | 2026-12-20 |

## Textures

Photographic PBR materials for the real look's ground, kerbs, walls and roofs (real/materials.js,
district-ground.js, district-buildings.js). All are CC0 from ambientCG (author: Lennart Demes),
downloaded as the 1K-JPG set on 20 Dec 2026 and rebuilt by `tools/textures/fetch.py`: halved to
512 px, colour saved as WebP (`<name>_c.webp`), and the OpenGL normal map's x and y packed with
the roughness map into one JPEG (`<name>_n.jpg`: red and green = normal, blue = roughness).
The displacement (depth) map is saved as `<name>_h.webp` and used since 22 Dec 2026 (spec 052): gap shade on
computers, true relief near the camera on the strong tiers. Ambient occlusion maps are not used. `textures/set.json` lists the layers with
their mean colours. The whole set is 3.9 MB
(phones skip the depth maps, 1.1 MB). `paint`, `metal`, `rubber`, `court`, `slate`, `cloth`, `fur`, `grime`, `terrace`, `snow` and `trodden` are turned to grey; the game colours them.

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| textures/asphalt_c.webp, asphalt_n.jpg | https://ambientcg.com/a/Asphalt020S | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/slabs_c.webp, slabs_n.jpg | https://ambientcg.com/a/PavingStones133 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/gravel_c.webp, gravel_n.jpg | https://ambientcg.com/a/Ground091 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/soil_c.webp, soil_n.jpg | https://ambientcg.com/a/Ground103 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/grass_c.webp, grass_n.jpg | https://ambientcg.com/a/Grass004 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/concrete_c.webp, concrete_n.jpg | https://ambientcg.com/a/Concrete025 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/plaster_c.webp, plaster_n.jpg | https://ambientcg.com/a/Plaster001 | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/rooftiles_c.webp, rooftiles_n.jpg | https://ambientcg.com/a/RoofingTiles014B | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/bitumen_c.webp, bitumen_n.jpg | https://ambientcg.com/a/Asphalt028A | Lennart Demes (ambientCG) | CC0 | 2026-12-20 |
| textures/brick_c.webp, brick_n.jpg, brick_h.webp | https://ambientcg.com/a/Bricks101 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/rubble_c.webp, rubble_n.jpg, rubble_h.webp | https://ambientcg.com/a/Bricks075A | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/setts_c.webp, setts_n.jpg, setts_h.webp | https://ambientcg.com/a/PavingStones070 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/wood_c.webp, wood_n.jpg, wood_h.webp | https://ambientcg.com/a/Wood049 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/paint_c.webp, paint_n.jpg, paint_h.webp | https://ambientcg.com/a/PaintedMetal004 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/metal_c.webp, metal_n.jpg, metal_h.webp | https://ambientcg.com/a/Metal055A | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/rock_c.webp, rock_n.jpg, rock_h.webp | https://ambientcg.com/a/Rock030 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/rubber_c.webp, rubber_n.jpg, rubber_h.webp | https://ambientcg.com/a/Rubber004 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/court_c.webp, court_n.jpg, court_h.webp | https://ambientcg.com/a/Rubber003 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/sand_c.webp, sand_n.jpg, sand_h.webp | https://ambientcg.com/a/Ground080 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/litter_c.webp, litter_n.jpg, litter_h.webp | https://ambientcg.com/a/Ground023 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/chips_c.webp, chips_n.jpg, chips_h.webp | https://ambientcg.com/a/WoodChips003 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/slate_c.webp, slate_n.jpg, slate_h.webp | https://ambientcg.com/a/RoofingTiles003 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/cloth_c.webp, cloth_n.jpg, cloth_h.webp | https://ambientcg.com/a/Fabric066 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/hex_c.webp, hex_n.jpg, hex_h.webp | https://ambientcg.com/a/PavingStones130 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/fur_c.webp, fur_n.jpg, fur_h.webp | https://ambientcg.com/a/Fabric084 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/grime_c.webp, grime_n.jpg, grime_h.webp | https://ambientcg.com/a/SurfaceImperfections014 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/canopy_c.webp, canopy_n.jpg, canopy_h.webp | https://ambientcg.com/a/Moss002 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/snow_c.webp, snow_n.jpg, snow_h.webp | https://ambientcg.com/a/Snow010A | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/trodden_c.webp, trodden_n.jpg, trodden_h.webp | https://ambientcg.com/a/Snow006 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/ice_c.webp, ice_n.jpg, ice_h.webp | https://ambientcg.com/a/Ice003 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| textures/terrace_c.webp, terrace_n.jpg, terrace_h.webp | https://ambientcg.com/a/Marble012 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |

## Models: trees, street props, cars

Geometry, birch bark and far-view pictures are made by this project's own scripts
(tools/blender/trees_atlas.py, trees.py, props.py, cars.py, play.py; rebuild with tools/blender/common_build.sh).
The playground pieces, dog-park gear, fence and fountain (models/prop_play.glb, prop_park.glb) are modelled
in tools/blender/play.py with vertex colours only: no outside source. The same goes for the giant and the dog blimp (models/fog-giant.bin,
dog-blimp.bin, textures/giant_hide.webp; tools/eggs), the dog toys, street
dressing and the pieces of Adyliget park (models/prop_town.glb, prop_cuki.glb; tools/blender/pieces.py).
In the game the props also take the photo materials above (wood, paint, metal, rock, rubber, concrete), laid on
by models/surface.js. Of the model files, only the bark and leaf photographs below are third-party.
The four understory plants in models/tree_ground.webp are our own seeded Blender models and renders (tools/blender/ground_plants.py); no outside source.
The five detailed street props in models/prop_fine.glb are original procedural geometry (tools/blender/fine_street.py); no outside source or brand.

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| models/tree_lime.webp, tree_shrub.webp (bark strip, left quarter) | https://polyhaven.com/a/bark_brown_02 | Rob Tuytel (Poly Haven) | CC0 | 2026-12-20 |
| models/tree_maple.webp (bark strip) | https://polyhaven.com/a/trident_maple_bark | Poly Haven | CC0 | 2026-12-20 |
| models/tree_cherry.webp (bark strip) | https://polyhaven.com/a/sakura_bark | Poly Haven | CC0 | 2026-12-20 |
| models/tree_spruce.webp (bark strip) | https://polyhaven.com/a/pine_bark | Poly Haven | CC0 | 2026-12-20 |
| models/tree_lime.webp, tree_shrub.webp (leaves) | https://ambientcg.com/a/LeafSet024 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| models/tree_shrub_scan.webp (sprigs; bark strip as in tree_shrub.webp) | https://polyhaven.com/a/shrub_04 | Rico Cilliers (Poly Haven) | CC0 | 2026-12-30 |
| tools/blender/bush-forms.json (where the bushes' leaves gather) | https://polyhaven.com/a/searsia_lucida | James Ray Cock, Jenelle van Heerden (Poly Haven) | CC0 | 2026-12-30 |
| models/tree_maple.webp (leaves) | https://ambientcg.com/a/LeafSet010 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| models/tree_plane.webp (leaves; the bark is drawn) | https://ambientcg.com/a/LeafSet010 | Lennart Demes (ambientCG) | CC0 | 2026-12-23 |
| models/tree_birch.webp (leaves) | https://ambientcg.com/a/LeafSet014 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| models/tree_cherry.webp (leaves) | https://ambientcg.com/a/LeafSet022 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |
| models/tree_spruce.webp (leaves) | https://ambientcg.com/a/LeafSet019 | Lennart Demes (ambientCG) | CC0 | 2026-12-22 |

Changes: the 1k diffuse map was cropped to its left half, scaled to 256 x 1024 and pasted into the
species atlas; no other maps of the sets are used.

## Fonts

`fonts/ui-latin.woff2`, `fonts/ui-latin-ext.woff2`: Archivo by Omnibus-Type, https://github.com/Omnibus-Type/Archivo, SIL Open Font License 1.1
(not CC0; http://scripts.sil.org/OFL). Cut down to the English and Hungarian letters, widths 75 to 100 and weights 400 to 800.
- `prop_fine_two.glb` — original procedural street lamps, bicycle rack, bin, letterbox, drinking fountain, boat and jetty (Blender; gpt, 31 Dec 2026), no external assets.

## The café by the water tower

Built by tools/blender/cafe/build.sh. Sizes and light layers follow the design handbook of [atelier-mcp](https://github.com/MickeyBadBad/atelier-mcp) (MIT); nothing of its code or files is used.

| File | Source | Author | License | Checked |
| --- | --- | --- | --- | --- |
| textures/cafe/floor.webp | [herringbone_parquet](https://polyhaven.com/a/herringbone_parquet) | Jenelle van Heerden, Sergej Majboroda (Poly Haven) | CC0 | 2026-12-31 |
| textures/cafe/wood.webp | [walnut_veneer_02](https://polyhaven.com/a/walnut_veneer_02), stained darker | Jenelle van Heerden (Poly Haven) | CC0 | 2026-12-31 |
| textures/cafe/plaster.webp | [painted_plaster_wall](https://polyhaven.com/a/painted_plaster_wall), greyscale | Amal Kumar (Poly Haven) | CC0 | 2026-12-31 |
| models/cafe_things_\*.glb, cafe1_things_\*.glb, cafe2_things_\*.glb and textures/cafe/atlas.webp | [strawberry_chocolate_cake](https://polyhaven.com/a/strawberry_chocolate_cake), [carrot_cake](https://polyhaven.com/a/carrot_cake), [croissant](https://polyhaven.com/a/croissant), [tea_set_01](https://polyhaven.com/a/tea_set_01), [potted_plant_02](https://polyhaven.com/a/potted_plant_02), [potted_plant_04](https://polyhaven.com/a/potted_plant_04), [brass_vase_03](https://polyhaven.com/a/brass_vase_03), [mantel_clock_01](https://polyhaven.com/a/mantel_clock_01), [wicker_basket_01](https://polyhaven.com/a/wicker_basket_01), [hanging_picture_frame_03](https://polyhaven.com/a/hanging_picture_frame_03), reduced; all else in them is project-built (tools/blender/cafe) | Kuutti Siitonen; Greg Zaal, James Ray Cock; Greg Zaal, Dario Barresi; James Ray Cock, Rico Cilliers, Jurita Burger; Rico Cilliers; James Ray Cock; Yann Kervran, Rico Cilliers (Poly Haven) | CC0 | 2026-12-31 |
| textures/cafe/oak.webp | [oak_veneer_01](https://polyhaven.com/a/oak_veneer_01), warmer | Jenelle van Heerden (Poly Haven) | CC0 | 2026-12-31 |
| textures/cafe/brick.webp | [brick_wall_006](https://polyhaven.com/a/brick_wall_006) | Jan Burghardt (Poly Haven) | CC0 | 2026-12-31 |
| textures/cafe/sack.webp | [hessian_230](https://polyhaven.com/a/hessian_230), lighter | colormass, Rico Cilliers (Poly Haven) | CC0 | 2026-12-31 |
| models/bakery_things_\*.glb, bakery1_things_\*.glb, bakery2_things_\*.glb and textures/cafe/bread.webp | [croissant](https://polyhaven.com/a/croissant), [wicker_basket_01](https://polyhaven.com/a/wicker_basket_01), [potted_plant_02](https://polyhaven.com/a/potted_plant_02), [potted_plant_04](https://polyhaven.com/a/potted_plant_04), reduced; the bread and all else in them, the floor tiles, wall tiles and rugs are project-built (tools/blender/cafe) | Greg Zaal, Dario Barresi; Kuutti Siitonen; Rico Cilliers; James Ray Cock (Poly Haven) | CC0 | 2026-12-31 |

`phone/packed/`: the photos of `textures/*_c.webp` packed for phones (tools/pack-photos.py, KTX-Software). `basis_transcoder.wasm`: Basis Universal, BinomialLLC, Apache License 2.0, as shipped with three.js r180.
- `models/prop_garden_things.glb`: original garden props and procedural 512 px atlas, made in Blender for this game (gpt; CC0, no external sources).
