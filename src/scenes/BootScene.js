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

    // Unified 16x16 3/4 top-down tilesets
    this.load.image('dorm_tiles', 'assets/tilesets/dorm_tiles.png');
    this.load.image('interiors', 'assets/tilesets/Interiors_free_16x16.png');
    this.load.image('atlas_16x', 'assets/tilesets/atlas_16x.png');
    this.load.image('dorm_bed', 'assets/tilesets/dorm_bed.png');
    this.load.image('serene_village', 'assets/tilesets/Serene_Village_16x16.png');
    this.load.image('campus_cobble', 'assets/tilesets/campus_cobble.png');
    this.load.image('kitchen_more', 'assets/tilesets/kitchen_more_16x16.png');
    this.load.image('west_street_tiles', 'assets/tilesets/west_street_16x16.png');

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
      'npc_stu_12'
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
