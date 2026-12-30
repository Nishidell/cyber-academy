import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    // Tiled JSON maps
    this.load.tilemapTiledJSON('dorm_room', 'assets/maps/dorm_room.json');
    this.load.tilemapTiledJSON('dorm_hallway', 'assets/maps/dorm_hallway.json');
    this.load.tilemapTiledJSON('campus_quad', 'assets/maps/campus_quad.json');
    this.load.tilemapTiledJSON('orientation_hall', 'assets/maps/orientation_hall.json');
    this.load.tilemapTiledJSON('academic_2f', 'assets/maps/academic_2f.json');
    this.load.tilemapTiledJSON('academic_3f', 'assets/maps/academic_3f.json');
    this.load.tilemapTiledJSON('cafe_linux_lab', 'assets/maps/cafe_linux_lab.json');
    this.load.tilemapTiledJSON('cafe_2f', 'assets/maps/cafe_2f.json');
    this.load.tilemapTiledJSON('south_campus', 'assets/maps/south_campus.json');
    this.load.tilemapTiledJSON('arcade_merch_wing', 'assets/maps/arcade_merch_wing.json');
    this.load.tilemapTiledJSON('ai_robotics_studio', 'assets/maps/ai_robotics_studio.json');
    this.load.tilemapTiledJSON('ai_studio_2f', 'assets/maps/ai_studio_2f.json');
    this.load.tilemapTiledJSON('forensics_tower', 'assets/maps/forensics_tower.json');
    this.load.tilemapTiledJSON('forensics_2f', 'assets/maps/forensics_2f.json');
    this.load.tilemapTiledJSON('soc_command', 'assets/maps/soc_command.json');
    this.load.tilemapTiledJSON('soc_2f', 'assets/maps/soc_2f.json');
    // Box 4: University West Street & Non-Rectangular Landmarks
    this.load.tilemapTiledJSON('west_street', 'assets/maps/west_street.json');
    this.load.tilemapTiledJSON('west_gymnasium', 'assets/maps/west_gymnasium.json');
    this.load.tilemapTiledJSON('west_archives', 'assets/maps/west_archives.json');
    this.load.tilemapTiledJSON('west_archives_2f', 'assets/maps/west_archives_2f.json');
    this.load.tilemapTiledJSON('west_annex', 'assets/maps/west_annex.json');
    this.load.tilemapTiledJSON('west_konbini', 'assets/maps/west_konbini.json');
    // Harbor Side & Beach Promenade (Route 44 Bus-Only Coastal Expansion)
    this.load.tilemapTiledJSON('harbor_side', 'assets/maps/harbor_side.json');
    this.load.tilemapTiledJSON('harbor_post_office', 'assets/maps/harbor_post_office.json');
    this.load.tilemapTiledJSON('harbor_police_station', 'assets/maps/harbor_police_station.json');

    // Unified 16x16 3/4 top-down tilesets
    this.load.image('dorm_tiles', 'assets/tilesets/dorm_tiles.png');
    this.load.image('interiors', 'assets/tilesets/Interiors_free_16x16.png');
    this.load.image('atlas_16x', 'assets/tilesets/atlas_16x.png');
    this.load.image('dorm_bed', 'assets/tilesets/dorm_bed.png');
    this.load.image('serene_village', 'assets/tilesets/Serene_Village_16x16.png');
    this.load.image('campus_cobble', 'assets/tilesets/campus_cobble.png');
    this.load.image('kitchen_more', 'assets/tilesets/kitchen_more_16x16.png');
    this.load.image('west_street_tiles', 'assets/tilesets/west_street_16x16.png');
    this.load.image('harbor_side_tiles', 'assets/tilesets/harbor_side_16x16.png');
    this.load.image('harbor_interiors', 'assets/tilesets/harbor_interiors_16x16.png');
    this.load.image('box2_academic_tiles', 'assets/tilesets/box2_academic_tiles_16x16.png');
    this.load.image('box5_interiors', 'assets/tilesets/box5_interiors_16x16.png');

    // Box 2 & Box 5 LimeZu Modern Exteriors Campus Buildings
    this.load.image('campus_dorm', 'assets/buildings/campus_dorm.png');
    this.load.image('campus_academic', 'assets/buildings/campus_academic.png');
    this.load.image('campus_cafe', 'assets/buildings/campus_cafe.png');
    this.load.image('south_arcade', 'assets/buildings/south_arcade.png');
    this.load.image('south_ai_studio', 'assets/buildings/south_ai_studio.png');
    this.load.image('south_forensics_tower', 'assets/buildings/south_forensics_tower.png');
    this.load.image('south_soc_hq', 'assets/buildings/south_soc_hq.png');

    // Box 4 LimeZu Modern Exteriors Landmark Buildings, Urban Street Props & Vehicles
    this.load.image('bldg_gymnasium', 'assets/buildings/bldg_gymnasium.png');
    this.load.image('bldg_archives', 'assets/buildings/bldg_archives.png');
    this.load.image('bldg_annex', 'assets/buildings/bldg_annex.png');
    this.load.image('bldg_konbini', 'assets/buildings/bldg_konbini.png');
    // Harbor Side & Beach Promenade Coastal Buildings, Multi-Directional Props & Animated Wildlife
    this.load.image('bldg_harbor_post', 'assets/buildings/bldg_harbor_post.png');
    this.load.image('bldg_harbor_police', 'assets/buildings/bldg_harbor_police.png');
    this.load.image('prop_harbor_delivery_truck', 'assets/props/prop_harbor_delivery_truck.png');
    this.load.image('prop_harbor_police_car', 'assets/props/prop_harbor_police_car.png');
    this.load.image('prop_harbor_police_box', 'assets/props/prop_harbor_police_box.png');
    this.load.image('prop_harbor_stop_barrier', 'assets/props/prop_harbor_stop_barrier.png');
    this.load.image('prop_harbor_bus_south', 'assets/props/prop_harbor_bus_south.png');
    this.load.image('prop_harbor_bus_shelter_west', 'assets/props/prop_harbor_bus_shelter_west.png');
    this.load.image('prop_harbor_ice_cream_truck', 'assets/props/prop_harbor_ice_cream_truck.png');
    this.load.image('prop_harbor_boat', 'assets/props/prop_harbor_boat.png');
    this.load.image('prop_harbor_lighthouse', 'assets/props/prop_harbor_lighthouse.png');
    this.load.image('prop_harbor_shark_bar_west', 'assets/props/prop_harbor_shark_bar_west.png');
    this.load.image('prop_harbor_tiki_bar', 'assets/props/prop_harbor_tiki_bar.png');
    this.load.image('prop_harbor_beach_arch', 'assets/props/prop_harbor_beach_arch.png');
    this.load.image('prop_harbor_palm', 'assets/props/prop_harbor_palm.png');
    this.load.image('prop_harbor_umbrella_blue', 'assets/props/prop_harbor_umbrella_blue.png');
    this.load.image('prop_harbor_umbrella_green', 'assets/props/prop_harbor_umbrella_green.png');
    this.load.image('prop_harbor_umbrella_yellow', 'assets/props/prop_harbor_umbrella_yellow.png');
    this.load.image('prop_harbor_towel_blue', 'assets/props/prop_harbor_towel_blue.png');
    this.load.image('prop_harbor_towel_yellow', 'assets/props/prop_harbor_towel_yellow.png');
    this.load.image('prop_harbor_towel_green', 'assets/props/prop_harbor_towel_green.png');
    this.load.image('prop_harbor_towel_pink', 'assets/props/prop_harbor_towel_pink.png');
    this.load.image('prop_harbor_sandcastle', 'assets/props/prop_harbor_sandcastle.png');
    this.load.image('prop_harbor_volleyball', 'assets/props/prop_harbor_volleyball.png');
    this.load.image('prop_harbor_volleyball_ball', 'assets/props/prop_harbor_volleyball_ball.png');
    this.load.image('prop_harbor_sea_rock', 'assets/props/prop_harbor_sea_rock.png');
    this.load.image('prop_harbor_tree_cypress', 'assets/props/prop_harbor_tree_cypress.png');
    this.load.image('prop_harbor_tree_oval', 'assets/props/prop_harbor_tree_oval.png');
    this.load.image('prop_harbor_tree_oak', 'assets/props/prop_harbor_tree_oak.png');
    this.load.image('prop_harbor_tree_fruit', 'assets/props/prop_harbor_tree_fruit.png');
    this.load.image('prop_harbor_flowerbed_mix', 'assets/props/prop_harbor_flowerbed_mix.png');
    this.load.image('prop_harbor_flowerbed_pink', 'assets/props/prop_harbor_flowerbed_pink.png');
    this.load.image('prop_harbor_notice_board', 'assets/props/prop_harbor_notice_board.png');
    this.load.image('prop_harbor_lamp', 'assets/props/prop_harbor_lamp.png');
    this.load.image('prop_harbor_phone_booth', 'assets/props/prop_harbor_phone_booth.png');
    this.load.image('prop_harbor_container_tan', 'assets/props/prop_harbor_container_tan.png');
    this.load.image('prop_harbor_container_blue', 'assets/props/prop_harbor_container_blue.png');
    this.load.image('prop_harbor_mailbox_blue', 'assets/props/prop_harbor_mailbox_blue.png');
    this.load.image('prop_harbor_parcels', 'assets/props/prop_harbor_parcels.png');
    this.load.image('prop_harbor_crate', 'assets/props/prop_harbor_crate.png');
    this.load.image('prop_harbor_foamy_rock_lg', 'assets/props/prop_harbor_foamy_rock_lg.png');
    this.load.image('prop_harbor_foamy_rock_md', 'assets/props/prop_harbor_foamy_rock_md.png');
    this.load.image('prop_harbor_foamy_rock_sm', 'assets/props/prop_harbor_foamy_rock_sm.png');
    this.load.image('prop_harbor_post_roof_sign', 'assets/props/prop_harbor_post_roof_sign.png');
    this.load.image('prop_harbor_post_doormat', 'assets/props/prop_harbor_post_doormat.png');
    this.load.image('prop_harbor_beach_ball', 'assets/props/prop_harbor_beach_ball.png');
    this.load.image('prop_harbor_bucket_shovel', 'assets/props/prop_harbor_bucket_shovel.png');
    // Custom LimeZu-Matched Harbor Side Interior & Exterior Props (21-Item Locked Spec)
    this.load.image('prop_hc_stairs_wood', 'assets/props/prop_hc_stairs_wood.png');
    this.load.image('prop_hc_glass_doors', 'assets/props/prop_hc_glass_doors.png');
    this.load.image('prop_hc_mat_brown', 'assets/props/prop_hc_mat_brown.png');
    this.load.image('prop_hc_mat_blue', 'assets/props/prop_hc_mat_blue.png');
    this.load.image('prop_hc_stanchion', 'assets/props/prop_hc_stanchion.png');
    this.load.image('prop_hc_officer_gate', 'assets/props/prop_hc_officer_gate.png');
    this.load.image('prop_hc_post_counter', 'assets/props/prop_hc_post_counter.png');
    this.load.image('prop_hc_police_counter', 'assets/props/prop_hc_police_counter.png');
    this.load.image('prop_hc_parcel_rack', 'assets/props/prop_hc_parcel_rack.png');
    this.load.image('prop_hc_po_boxes', 'assets/props/prop_hc_po_boxes.png');
    this.load.image('prop_hc_fragile_table', 'assets/props/prop_hc_fragile_table.png');
    this.load.image('prop_hc_packing_table', 'assets/props/prop_hc_packing_table.png');
    this.load.image('prop_hc_detective_desk', 'assets/props/prop_hc_detective_desk.png');
    this.load.image('prop_hc_swivel_chair', 'assets/props/prop_hc_swivel_chair.png');
    this.load.image('prop_hc_cctv_grid', 'assets/props/prop_hc_cctv_grid.png');
    this.load.image('prop_hc_corkboard', 'assets/props/prop_hc_corkboard.png');
    this.load.image('prop_hc_evidence_shelf', 'assets/props/prop_hc_evidence_shelf.png');
    this.load.image('prop_hc_navy_sofa', 'assets/props/prop_hc_navy_sofa.png');
    this.load.image('prop_hc_brochure_stand', 'assets/props/prop_hc_brochure_stand.png');
    this.load.image('prop_hc_trash_bin', 'assets/props/prop_hc_trash_bin.png');
    this.load.image('prop_hc_dock_reset', 'assets/props/prop_hc_dock_reset.png');
    this.load.image('prop_hc_palm_planter', 'assets/props/prop_hc_palm_planter.png');
    this.load.image('prop_hc_bar_stool', 'assets/props/prop_hc_bar_stool.png');
    this.load.image('prop_hc_round_stool', 'assets/props/prop_hc_round_stool.png');
    this.load.image('prop_hc_post_window', 'assets/props/prop_hc_post_window.png');
    this.load.image('prop_hc_post_route_map', 'assets/props/prop_hc_post_route_map.png');
    this.load.image('prop_hc_post_twin_monitor', 'assets/props/prop_hc_post_twin_monitor.png');
    this.load.image('prop_hc_floor_box', 'assets/props/prop_hc_floor_box.png');
    this.load.image('prop_hc_wait_bench', 'assets/props/prop_hc_wait_bench.png');
    this.load.image('prop_hc_stairs_precinct', 'assets/props/prop_hc_stairs_precinct.png');
    this.load.image('prop_hc_police_window', 'assets/props/prop_hc_police_window.png');
    this.load.image('prop_hc_nook_divider_h', 'assets/props/prop_hc_nook_divider_h.png');
    this.load.image('prop_hc_nook_divider_v', 'assets/props/prop_hc_nook_divider_v.png');
    this.load.image('prop_hc_sofa_west', 'assets/props/prop_hc_sofa_west.png');
    // Box 2 (Campus Quad) Interiors Overhaul Props (Directional Stairs, Dorm, Academic 1F-3F, Cafe 1F-2F)
    this.load.image('prop_hc_stairs_2_up_e', 'assets/props/prop_hc_stairs_2_up_e.png');
    this.load.image('prop_hc_stairs_4_up_w', 'assets/props/prop_hc_stairs_4_up_w.png');
    this.load.image('prop_hc_stairs_6_down_e', 'assets/props/prop_hc_stairs_6_down_e.png');
    this.load.image('prop_hc_stairs_7_down_s', 'assets/props/prop_hc_stairs_7_down_s.png');
    this.load.image('prop_hc_dorm_mailboxes', 'assets/props/prop_hc_dorm_mailboxes.png');
    this.load.image('prop_hc_dorm_notice', 'assets/props/prop_hc_dorm_notice.png');
    this.load.image('prop_hc_dorm_oak_divider_post', 'assets/props/prop_hc_dorm_oak_divider_post.png');
    this.load.image('prop_hc_stairs_wood_switchback', 'assets/props/prop_hc_stairs_wood_switchback.png');
    this.load.image('prop_hc_dorm_door_101', 'assets/props/prop_hc_dorm_door_101.png');
    this.load.image('prop_hc_dorm_bed_blue', 'assets/props/prop_hc_dorm_bed_blue.png');
    this.load.image('prop_hc_dorm_pc_desk', 'assets/props/prop_hc_dorm_pc_desk.png');
    this.load.image('prop_hc_dorm_wardrobe', 'assets/props/prop_hc_dorm_wardrobe.png');
    this.load.image('prop_hc_armchair_east', 'assets/props/prop_hc_armchair_east.png');
    this.load.image('prop_hc_side_table_mug', 'assets/props/prop_hc_side_table_mug.png');
    this.load.image('prop_hc_tv_console', 'assets/props/prop_hc_tv_console.png');
    this.load.image('prop_hc_sofa_blue_e', 'assets/props/prop_hc_sofa_blue_e.png');
    this.load.image('prop_hc_sofa_blue_w', 'assets/props/prop_hc_sofa_blue_w.png');
    this.load.image('prop_hc_dorm_kitchen_back', 'assets/props/prop_hc_dorm_kitchen_back.png');
    this.load.image('prop_hc_dorm_kitchen_counter', 'assets/props/prop_hc_dorm_kitchen_counter.png');
    this.load.image('prop_hc_elevator_modern', 'assets/props/prop_hc_elevator_modern.png');
    this.load.image('prop_hc_lobby_counter_emerald', 'assets/props/prop_hc_lobby_counter_emerald.png');
    this.load.image('prop_hc_welcome_shield_screen', 'assets/props/prop_hc_welcome_shield_screen.png');
    this.load.image('prop_hc_crest_banner', 'assets/props/prop_hc_crest_banner.png');
    this.load.image('prop_hc_lobby_sofa_teal', 'assets/props/prop_hc_lobby_sofa_teal.png');
    this.load.image('prop_hc_lobby_sofa_teal_e', 'assets/props/prop_hc_lobby_sofa_teal_e.png');
    this.load.image('prop_hc_lobby_table', 'assets/props/prop_hc_lobby_table.png');
    this.load.image('prop_hc_mat_teal', 'assets/props/prop_hc_mat_teal.png');
    this.load.image('prop_hc_server_showcase_glass', 'assets/props/prop_hc_server_showcase_glass.png');
    this.load.image('prop_hc_it_closet_glass', 'assets/props/prop_hc_it_closet_glass.png');
    this.load.image('prop_hc_checkin_stand_e', 'assets/props/prop_hc_checkin_stand_e.png');
    this.load.image('prop_hc_lobby_window_wide', 'assets/props/prop_hc_lobby_window_wide.png');
    this.load.image('prop_hc_stairs_1_up_n', 'assets/props/prop_hc_stairs_1_up_n.png');
    this.load.image('prop_hc_av_patch_cabinet', 'assets/props/prop_hc_av_patch_cabinet.png');
    this.load.image('prop_hc_telemetry_grid_3f', 'assets/props/prop_hc_telemetry_grid_3f.png');
    this.load.image('prop_hc_classroom_podium', 'assets/props/prop_hc_classroom_podium.png');
    this.load.image('prop_hc_chalkboard_green', 'assets/props/prop_hc_chalkboard_green.png');
    this.load.image('prop_hc_student_desk_laptop', 'assets/props/prop_hc_student_desk_laptop.png');
    this.load.image('prop_hc_student_desk_book', 'assets/props/prop_hc_student_desk_book.png');
    this.load.image('prop_hc_wood_chair_n', 'assets/props/prop_hc_wood_chair_n.png');
    this.load.image('prop_hc_2f_sign', 'assets/props/prop_hc_2f_sign.png');
    this.load.image('prop_hc_exec_desk_walnut_north', 'assets/props/prop_hc_exec_desk_walnut_north.png');
    this.load.image('prop_hc_trial_desk_walnut', 'assets/props/prop_hc_trial_desk_walnut.png');
    this.load.image('prop_hc_walnut_bookshelf_e', 'assets/props/prop_hc_walnut_bookshelf_e.png');
    this.load.image('prop_hc_walnut_bookshelf_w', 'assets/props/prop_hc_walnut_bookshelf_w.png');
    this.load.image('prop_hc_trophy_case_walnut', 'assets/props/prop_hc_trophy_case_walnut.png');
    this.load.image('prop_hc_steel_archive_cab', 'assets/props/prop_hc_steel_archive_cab.png');
    this.load.image('prop_hc_world_map', 'assets/props/prop_hc_world_map.png');
    this.load.image('prop_hc_ficus_tree', 'assets/props/prop_hc_ficus_tree.png');
    this.load.image('prop_hc_small_plant', 'assets/props/prop_hc_small_plant.png');
    this.load.image('prop_hc_palm_plant', 'assets/props/prop_hc_palm_plant.png');
    this.load.image('prop_hc_wood_bookshelf', 'assets/props/prop_hc_wood_bookshelf.png');
    this.load.image('prop_hc_drink_coolers', 'assets/props/prop_hc_drink_coolers.png');
    this.load.image('prop_hc_espresso_bar', 'assets/props/prop_hc_espresso_bar.png');
    this.load.image('prop_hc_cafe_menu_board', 'assets/props/prop_hc_cafe_menu_board.png');
    this.load.image('prop_hc_cafe_kiosk', 'assets/props/prop_hc_cafe_kiosk.png');
    this.load.image('prop_hc_cafe_table_sq', 'assets/props/prop_hc_cafe_table_sq.png');
    this.load.image('prop_hc_glass_server_wall_v', 'assets/props/prop_hc_glass_server_wall_v.png');
    this.load.image('prop_hc_server_rack_compute', 'assets/props/prop_hc_server_rack_compute.png');
    this.load.image('prop_hc_server_rack_patch', 'assets/props/prop_hc_server_rack_patch.png');
    this.load.image('prop_hc_linux_wall_screen', 'assets/props/prop_hc_linux_wall_screen.png');
    this.load.image('prop_hc_wifi_chalkboard', 'assets/props/prop_hc_wifi_chalkboard.png');
    this.load.image('prop_hc_wifi_analyzer_desk', 'assets/props/prop_hc_wifi_analyzer_desk.png');
    this.load.image('prop_hc_router_shelf', 'assets/props/prop_hc_router_shelf.png');
    this.load.image('prop_hc_wifi_test_cabinet', 'assets/props/prop_hc_wifi_test_cabinet.png');
    this.load.image('prop_hc_wifi_laptop_desk', 'assets/props/prop_hc_wifi_laptop_desk.png');
    this.load.image('prop_hc_pastry_counter_v', 'assets/props/prop_hc_pastry_counter_v.png');
    this.load.image('prop_hc_sofa_beige_e', 'assets/props/prop_hc_sofa_beige_e.png');
    this.load.image('prop_hc_study_table_books', 'assets/props/prop_hc_study_table_books.png');
    this.load.image('prop_hc_oak_divider_rail', 'assets/props/prop_hc_oak_divider_rail.png');
    // Box 5 (South Campus Plaza) Interiors Overhaul Props (Dept 3-6 + Stair #8)
    this.load.image('prop_hc_stairs_8_down_w', 'assets/props/prop_hc_stairs_8_down_w.png');
    [
      'prop_b5_arcade_cab_cyan',
      'prop_b5_arcade_cab_amber',
      'prop_b5_arcade_cab_magenta',
      'prop_b5_claw_machine',
      'prop_b5_token_changer',
      'prop_b5_neon_joystick_sign',
      'prop_b5_arcade_vending',
      'prop_b5_cocktail_table',
      'prop_b5_prize_rules_board',
      'prop_b5_bitbot_standee',
      'prop_b5_merch_shelf_wall',
      'prop_b5_hoodie_poster',
      'prop_b5_merch_counter_l',
      'prop_b5_hoodie_rack',
      'prop_b5_floor_mirror',
      'prop_b5_gift_boxes',
      'prop_b5_merch_kiosk',
      'prop_b5_ai_arena_pad',
      'prop_b5_tool_chest_red',
      'prop_b5_ai_louver_window',
      'prop_b5_ai_policy_board',
      'prop_b5_ai_guardrail_console',
      'prop_b5_3d_printer',
      'prop_b5_ai_notes_desk',
      'prop_b5_minibot_dock',
      'prop_b5_ai_parts_locker',
      'prop_b5_robot_arm_bench',
      'prop_b5_lab_stool',
      'prop_b5_mat_ice_blue',
      'prop_b5_ai_skyline_window',
      'prop_b5_ai_safety_board',
      'prop_b5_hydro_planter',
      'prop_b5_holo_neural_core',
      'prop_b5_holo_console_curve',
      'prop_b5_holo_pedestal_pad',
      'prop_b5_swivel_chair_e',
      'prop_b5_swivel_chair_w',
      'prop_b5_holo_rail_l',
      'prop_b5_holo_rail_r',
      'prop_b5_drone_workbench',
      'prop_b5_drone_parts_rack',
      'prop_b5_drone_helipad',
      'prop_b5_ai_white_sofa',
      'prop_b5_ai_glass_table',
      'prop_b5_for_arch_window',
      'prop_b5_for_twin_windows',
      'prop_b5_banner_easel',
      'prop_b5_studio_spotlight',
      'prop_b5_for_console',
      'prop_b5_for_bookshelf',
      'prop_b5_for_bookshelf_w',
      'prop_b5_for_imaging_bench',
      'prop_b5_evidence_crates',
      'prop_b5_hex_workbench',
      'prop_b5_uv_table',
      'prop_b5_for_filing_cab',
      'prop_b5_for_telescope',
      'prop_b5_for_log_desk',
      'prop_b5_encoding_board',
      'prop_b5_rf_spectrum_bench',
      'prop_b5_waveform_desk',
      'prop_b5_brass_globe',
      'prop_b5_cipher_table',
      'prop_b5_chesterfield_chair',
      'prop_b5_brass_floor_lamp',
      'prop_b5_mat_stone',
      'prop_b5_soc_window',
      'prop_b5_soc_dais',
      'prop_b5_soc_case_wall',
      'prop_b5_soc_utc_bar',
      'prop_b5_soc_lockdown_sw',
      'prop_b5_soc_siem_console',
      'prop_b5_soc_glass_vault',
      'prop_b5_soc_coffee_bar',
      'prop_b5_soc_water_cooler',
      'prop_b5_mat_navy_gold',
      'prop_b5_soc_balcony_doors',
      'prop_b5_soc_podium',
      'prop_b5_soc_flag_stand',
      'prop_b5_purple_team_board',
      'prop_b5_blue_shield_plaque',
      'prop_b5_banquet_table',
      'prop_b5_medal_table',
      'prop_b5_ceremony_chair',
      'prop_b5_soc_vip_sofa_w',
      'prop_b5_soc_oak_table',
      'prop_b4_arch_circ_desk',
      'prop_b4_arch_sql_pc',
      'prop_b4_arch_reading_table',
      'prop_b4_arch_book_cart',
      'prop_b4_arch_bookshelf_ladder',
      'prop_b4_arch_armchair',
      'prop_b4_arch_bookdrop',
      'prop_b4_arch_rare_case',
      'prop_b4_arch_catalog_kiosk',
      'prop_b4_arch_study_carrel',
      'prop_b4_arch_cafe_booth',
      'prop_b4_arch_mag_rack',
      'prop_b4_konbini_snacks',
      'prop_b4_konbini_ramen',
      'prop_b4_konbini_counter',
      'prop_b4_annex_war_table',
      'prop_b4_annex_espresso',
      'prop_b4_annex_crucible_rig',
      'prop_b4_annex_workbench',
      'prop_b4_annex_whiteboard_crates',
      'prop_b4_expo_crypto',
      'prop_b4_expo_forensics',
      'prop_b4_expo_cloud',
      'prop_b4_expo_osint',
      'prop_b4_expo_linux',
      'prop_b4_expo_podium',
      'prop_b4_expo_kiosk',
      'prop_b4_expo_swag',
      'prop_b4_expo_bench',
      'prop_b4_glass_partition',
      'prop_b4_glass_wall_h32',
      'prop_b4_glass_wall_h48',
      'prop_b4_glass_wall_h64',
      'prop_b4_glass_wall_h96',
      'prop_b4_glass_wall_v24',
      'prop_b4_glass_wall_v32',
      'prop_b4_glass_wall_v48',
      'prop_b4_glass_wall_v64',
      'prop_b4_annex_vance_board',
      'prop_b4_annex_ops_board',
      'prop_hc_stairs_5_down_n',
      'prop_b4_konbini_cooler',
      'prop_b4_konbini_fridge',
      'prop_b4_konbini_door',
      'prop_b4_konbini_prep_counter',
      'prop_b4_konbini_window',
      'prop_b4_konbini_bin',
      'prop_b4_expo_rug_crimson',
      'prop_b4_expo_rug_navy',
      'prop_b4_expo_sign_crypto',
      'prop_b4_expo_sign_forensics',
      'prop_b4_expo_sign_osint',
      'prop_b4_expo_sign_linux'
    ].forEach((k) => this.load.image(k, `assets/props/${k}.png`));
    this.load.spritesheet('prop_harbor_buoy_line', 'assets/props/prop_harbor_buoy_line.png', {
      frameWidth: 16,
      frameHeight: 16
    });
    this.load.spritesheet('prop_harbor_buoy_channel', 'assets/props/prop_harbor_buoy_channel.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('prop_harbor_seagull', 'assets/props/prop_harbor_seagull.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('prop_harbor_crab', 'assets/props/prop_harbor_crab.png', {
      frameWidth: 32,
      frameHeight: 16
    });
    this.load.spritesheet('prop_harbor_swimmers', 'assets/props/prop_harbor_swimmers.png', {
      frameWidth: 16,
      frameHeight: 32
    });
    this.load.image('prop_bus_shelter', 'assets/props/prop_bus_shelter.png');
    this.load.image('prop_vending_duo', 'assets/props/prop_vending_duo.png');
    this.load.image('prop_bike_rack', 'assets/props/prop_bike_rack.png');
    this.load.image('prop_scooter_duo', 'assets/props/prop_scooter_duo.png');
    this.load.image('prop_street_lamp', 'assets/props/prop_street_lamp.png');
    this.load.image('prop_city_tree', 'assets/props/prop_city_tree.png');
    this.load.image('prop_crosswalk_signal', 'assets/props/prop_crosswalk_signal.png');
    this.load.image('prop_phone_booth', 'assets/props/prop_phone_booth.png');
    // Box 4 Lively Indoor LimeZu Props (Cyber Expo Hall, Metro Archives, Defense Annex)
    this.load.image('prop_indoor_kiosk', 'assets/props/prop_indoor_kiosk.png');
    this.load.image('prop_expo_podium', 'assets/props/prop_expo_podium.png');
    this.load.image('prop_telemetry_kiosk', 'assets/props/prop_telemetry_kiosk.png');
    this.load.image('prop_south_vending_twin', 'assets/props/prop_south_vending_twin.png');
    this.load.image('prop_expo_bench', 'assets/props/prop_expo_bench.png');
    this.load.image('prop_network_wallmap', 'assets/props/prop_network_wallmap.png');
    this.load.image('prop_archive_table', 'assets/props/prop_archive_table.png');
    this.load.image('prop_archive_crates', 'assets/props/prop_archive_crates.png');
    this.load.spritesheet('veh_bus_left_drive', 'assets/props/veh_bus_left_drive.png', {
      frameWidth: 124,
      frameHeight: 66
    });
    this.load.spritesheet('veh_car_red_drive', 'assets/props/veh_car_red_drive.png', {
      frameWidth: 80,
      frameHeight: 42
    });
    this.load.spritesheet('veh_car_blue_drive', 'assets/props/veh_car_blue_drive.png', {
      frameWidth: 80,
      frameHeight: 42
    });
    this.load.spritesheet('veh_car_yellow_drive', 'assets/props/veh_car_yellow_drive.png', {
      frameWidth: 96,
      frameHeight: 42
    });
    this.load.spritesheet('veh_car_green_left', 'assets/props/veh_car_green_left.png', {
      frameWidth: 80,
      frameHeight: 42
    });
    this.load.spritesheet('veh_car_white_left', 'assets/props/veh_car_white_left.png', {
      frameWidth: 96,
      frameHeight: 42
    });
    // Animated LimeZu campus centerpiece fountains & sleek cyber monitors
    this.load.spritesheet('prop_quad_fountain', 'assets/props/prop_quad_fountain.png', {
      frameWidth: 64,
      frameHeight: 80
    });
    this.load.spritesheet(
      'prop_south_statue_fountain',
      'assets/props/prop_south_statue_fountain.png',
      {
        frameWidth: 48,
        frameHeight: 96
      }
    );
    this.load.image('prop_cyber_monitor', 'assets/props/prop_cyber_monitor.png');
    this.load.image('prop_map_monitor', 'assets/props/prop_map_monitor.png');
    this.load.image('prop_vending_soda', 'assets/props/prop_vending_soda.png');
    this.load.image('prop_vending_coffee', 'assets/props/prop_vending_coffee.png');
    this.load.image('prop_bench_wood_h', 'assets/props/prop_bench_wood_h.png');
    this.load.image('prop_bench_wood_n', 'assets/props/prop_bench_wood_n.png');
    this.load.image('prop_bench_wood_v_right', 'assets/props/prop_bench_wood_v_right.png');
    this.load.image('prop_bench_wood_v_left', 'assets/props/prop_bench_wood_v_left.png');
    this.load.image('prop_bench_short_v_right', 'assets/props/prop_bench_short_v_right.png');
    this.load.image('prop_bench_short_v_left', 'assets/props/prop_bench_short_v_left.png');
    this.load.image('prop_tactical_board_1', 'assets/props/prop_tactical_board_1.png');
    this.load.image('prop_dual_wall_monitor', 'assets/props/prop_dual_wall_monitor.png');
    this.load.image('prop_white_wall_screen', 'assets/props/prop_white_wall_screen.png');

    // Honeyfield Core Nature (CC0) terrain tilesets
    this.load.image('honey_grass', 'assets/nature/tilesets/fill_detailed_grass.png');
    this.load.image('honey_water', 'assets/nature/tilesets/detailed_water_in_grass.png');

    // Honeyfield Core Nature static sprites
    this.load.image('hf_pine', 'assets/nature/sprites/pine_mature.png');
    this.load.image('hf_stump', 'assets/nature/sprites/oak_stump.png');
    this.load.image('hf_bush_big', 'assets/nature/sprites/bush_round_big.png');
    this.load.image('hf_bush_flower', 'assets/nature/sprites/bush_flowering_small_white.png');
    this.load.image('hf_clover', 'assets/nature/sprites/clover_1.png');
    this.load.image('hf_lily', 'assets/nature/sprites/lily_1.png');
    this.load.image('hf_daffodil', 'assets/nature/sprites/daffodil_bloom.png');
    this.load.image('hf_crocus', 'assets/nature/sprites/crocus_bloom.png');
    this.load.image('hf_tulip_bud', 'assets/nature/sprites/tulip_bud.png');
    this.load.image('hf_rock_large', 'assets/nature/sprites/rock_large_8.png');
    this.load.image('hf_rock_medium', 'assets/nature/sprites/rock_medium_4.png');
    this.load.image('hf_rock_small', 'assets/nature/sprites/rock_small_1.png');
    this.load.image('hf_pebbles', 'assets/nature/sprites/pebbles_2.png');
    this.load.image('hf_decal_daisy', 'assets/nature/sprites/decal_daisy_pink.png');
    this.load.image('hf_decal_yellow', 'assets/nature/sprites/decal_spike_yellow.png');
    this.load.image('hf_decal_clover', 'assets/nature/sprites/decal_clover_1.png');
    this.load.image('hf_decal_stones', 'assets/nature/sprites/decal_stones_1.png');

    // Honeyfield Core Nature animated strips (oak expanded to 56x94 for rounded right canopy)
    this.load.spritesheet('hf_oak_rustle', 'assets/nature/animations/oak_mature_rustle_strip.png', {
      frameWidth: 56,
      frameHeight: 94
    });
    this.load.spritesheet('hf_tulip_sway', 'assets/nature/animations/tulip_bloom_sway_strip.png', {
      frameWidth: 9,
      frameHeight: 11
    });
    this.load.spritesheet('hf_tuft1_sway', 'assets/nature/animations/tuft_1_sway_strip.png', {
      frameWidth: 13,
      frameHeight: 9
    });
    this.load.spritesheet('hf_tuft3_sway', 'assets/nature/animations/tuft_3_sway_strip.png', {
      frameWidth: 13,
      frameHeight: 13
    });
    this.load.spritesheet('hf_reeds_sway', 'assets/nature/animations/reeds_2_sway_strip.png', {
      frameWidth: 16,
      frameHeight: 17
    });
    this.load.spritesheet('hf_water_shimmer', 'assets/nature/animations/water_shimmer_strip.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('hf_butterfly', 'assets/nature/animations/butterfly_orange_strip.png', {
      frameWidth: 7,
      frameHeight: 5
    });
    this.load.spritesheet('hf_duck_left', 'assets/nature/animations/duck_mallard_left_strip.png', {
      frameWidth: 16,
      frameHeight: 10
    });
    this.load.spritesheet('hf_duck_right', 'assets/nature/animations/duck_mallard_right_strip.png', {
      frameWidth: 16,
      frameHeight: 10
    });
    this.load.spritesheet('hf_sparrow_peck_left', 'assets/nature/animations/bird_sparrow_peck_left_strip.png', {
      frameWidth: 12,
      frameHeight: 14
    });
    this.load.spritesheet('hf_sparrow_peck_right', 'assets/nature/animations/bird_sparrow_peck_right_strip.png', {
      frameWidth: 12,
      frameHeight: 14
    });

    // Original eco-campus props, centered table spreads & animated BitBot helper drone
    this.load.image('campus_lamp', 'assets/props/campus_lamp.png');
    this.load.image('recycle_bin', 'assets/props/recycle_bin.png');
    this.load.image('table_study_spread', 'assets/props/table_study_spread.png');
    this.load.image('table_cafe_spread', 'assets/props/table_cafe_spread.png');
    this.load.image('prop_stool', 'assets/props/prop_stool.png');
    this.load.image('elevator_door', 'assets/props/elevator_door.png');
    this.load.image('stairs_up', 'assets/props/stairs_up.png');
    this.load.image('stairs_down', 'assets/props/stairs_down.png');
    this.load.image('trophy_case', 'assets/props/trophy_case.png');
    this.load.image('ada_core', 'assets/props/ada_core.png');
    this.load.image('signal_scope', 'assets/props/signal_scope.png');
    this.load.image('soc_holo_board', 'assets/props/soc_holo_board.png');
    this.load.image('prop_busker_amp', 'assets/props/prop_busker_amp.png');
    this.load.spritesheet('prop_pigeon_1', 'assets/props/prop_pigeon_1.png', {
      frameWidth: 16,
      frameHeight: 16
    });
    this.load.spritesheet('prop_pigeon_2', 'assets/props/prop_pigeon_2.png', {
      frameWidth: 16,
      frameHeight: 16
    });
    this.load.spritesheet('prop_drinking_fountain', 'assets/props/prop_drinking_fountain.png', {
      frameWidth: 32,
      frameHeight: 48
    });
    this.load.spritesheet('prop_campus_drone', 'assets/props/prop_campus_drone.png', {
      frameWidth: 16,
      frameHeight: 22
    });
    this.load.spritesheet('bitbot', 'assets/props/bitbot_strip.png', {
      frameWidth: 16,
      frameHeight: 24
    });
    this.load.spritesheet('npc_busker_guitar', 'assets/sprites/npcs/npc_busker_guitar.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    // Confirmed 384x224 character spritesheets (16x32 per frame, 24x7 grid)
    this.load.spritesheet('player', 'assets/sprites/player.png', {
      frameWidth: 16,
      frameHeight: 32
    });
    this.load.spritesheet('npc_adam', 'assets/sprites/Adam_16x16.png', {
      frameWidth: 16,
      frameHeight: 32
    });
    this.load.spritesheet('npc_amelia', 'assets/sprites/Amelia_16x16.png', {
      frameWidth: 16,
      frameHeight: 32
    });
    this.load.spritesheet('npc_bob', 'assets/sprites/Bob_16x16.png', {
      frameWidth: 16,
      frameHeight: 32
    });

    // 16 distinct Cyber Academy NPC variants (hair colors, campus outfits & pixel accessories)
    const npcVariants = [
      'npc_leo',
      'npc_solis',
      'npc_tuxworth',
      'npc_kael',
      'npc_stu_01',
      'npc_stu_02',
      'npc_stu_03',
      'npc_stu_04',
      'npc_stu_05',
      'npc_stu_06',
      'npc_stu_07',
      'npc_stu_08',
      'npc_stu_09',
      'npc_stu_10',
      'npc_stu_11',
      'npc_stu_12',
      'npc_postman_ben',
      'npc_postman_maya',
      'npc_beach_surfer',
      'npc_beach_swimmer_f',
      'npc_beach_trunks'
    ];
    for (const key of npcVariants) {
      this.load.spritesheet(key, `assets/sprites/npcs/${key}.png`, {
        frameWidth: 16,
        frameHeight: 32
      });
    }
  }

  create() {
    this.scene.start('TitleScene');
  }
}
