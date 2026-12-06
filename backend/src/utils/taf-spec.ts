// TecDoc TAF fixed-width layouts, generated from "TecDoc Data Format 2.7" (document 2.0.31, January 2026).
// [column, start position (0-based), length, type]. N -> BIGINT, everything else -> VARCHAR.
// Columns starting with "_" are skipped (the table number on every row, reserved blanks).
// Every layout was checked against the real files: record length and table-number position match.
// The 21 tables loaded before keep their original column names (queries depend on them);
// 050 and 231 got the columns the old layout was missing.

export type TafColumn = [name: string, pos: number, len: number, type: "N" | "C"];

export interface TafTable {
    recordLength: number;
    columns: TafColumn[];
}

export const tafSpec: Record<string, TafTable> = {
    // Header
    "001": { recordLength: 58, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["data", 7, 4, "N"], ["version_date", 11, 8, "N"], ["full", 19, 1, "N"], ["man_no", 20, 6, "N"], ["brand_name", 26, 20, "C"], ["ref_data_version", 46, 4, "N"], ["_reserved", 50, 4, "N"], ["format", 54, 3, "C"], ["delete_flag", 57, 1, "N"]] },
    // Reference Data Announcements (RemainToDelete List)
    "005": { recordLength: 146, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["del_type", 7, 3, "C"], ["del_no", 10, 9, "N"], ["del_status", 19, 3, "C"], ["del_data_release", 22, 4, "N"], ["del_date", 26, 8, "N"], ["replacement_no", 34, 9, "N"], ["reason", 43, 3, "C"], ["comment", 46, 100, "C"]] },
    // Country Table
    "010": { recordLength: 71, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["term_no", 32, 9, "N"], ["traffic", 41, 1, "C"], ["cur_no", 42, 3, "N"], ["cur_code", 45, 3, "C"], ["cur_term_no", 48, 9, "N"], ["area_code", 57, 5, "C"], ["is_group", 62, 1, "N"], ["iso_code2", 63, 2, "C"], ["iso_code3", 65, 3, "C"], ["iso_code_no", 68, 3, "N"]] },
    // Country and Language-dependent Descriptions
    "012": { recordLength: 104, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["c_term_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["lang_no", 41, 3, "N"], ["term", 44, 60, "C"]] },
    // Country Groups
    "013": { recordLength: 35, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_grp", 29, 3, "C"], ["country_code", 32, 3, "C"]] },
    // Document Types
    "014": { recordLength: 43, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["doc_type", 29, 2, "N"], ["term_no", 31, 9, "N"], ["extension", 40, 3, "C"]] },
    // Language
    "020": { recordLength: 47, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["lang_no", 29, 3, "N"], ["term_no", 32, 9, "N"], ["iso_code", 41, 2, "C"], ["codepage", 43, 4, "N"]] },
    // Language Descriptions
    "030": { recordLength: 102, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["term_no", 29, 9, "N"], ["lang_no", 38, 3, "N"], ["term", 41, 60, "C"], ["delete_flag", 101, 1, "N"]] },
    // Language Descriptions for Article Criteria (Logistics)
    "031": { recordLength: 79, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["term_no", 7, 9, "N"], ["lang_no", 16, 3, "N"], ["term", 19, 60, "C"]] },
    // Text Modules
    "035": { recordLength: 103, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["txt_mod_no", 29, 6, "C"], ["lang_no", 35, 3, "N"], ["fixed", 38, 1, "N"], ["seq_no", 39, 3, "N"], ["text", 42, 60, "C"], ["delete_flag", 102, 1, "N"]] },
    // Data Supplier Main Address
    "040": { recordLength: 448, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["term1", 7, 40, "C"], ["term2", 47, 40, "C"], ["street1", 87, 40, "C"], ["street2", 127, 40, "C"], ["po_box", 167, 10, "C"], ["country_prefix", 177, 3, "C"], ["post_code", 180, 8, "C"], ["post_code_po_box", 188, 8, "C"], ["post_code_cus", 196, 8, "C"], ["city1", 204, 40, "C"], ["city2", 244, 40, "C"], ["phone", 284, 20, "C"], ["fax", 304, 20, "C"], ["email", 324, 60, "C"], ["web", 384, 60, "C"], ["adr_type", 444, 3, "N"], ["delete_flag", 447, 1, "N"]] },
    // Data Supplier Logos
    "042": { recordLength: 22, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["country_code", 7, 3, "C"], ["doc_no", 10, 9, "N"], ["doc_type", 19, 2, "N"], ["delete_flag", 21, 1, "N"]] },
    // Data Supplier Addresses
    "043": { recordLength: 451, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["adr_type", 7, 3, "N"], ["country_code", 10, 3, "C"], ["term1", 13, 40, "C"], ["term2", 53, 40, "C"], ["street1", 93, 40, "C"], ["street2", 133, 40, "C"], ["po_box", 173, 10, "C"], ["country_prefix", 183, 3, "C"], ["post_code", 186, 8, "C"], ["post_code_po_box", 194, 8, "C"], ["post_code_cus", 202, 8, "C"], ["city1", 210, 40, "C"], ["city2", 250, 40, "C"], ["phone", 290, 20, "C"], ["fax", 310, 20, "C"], ["email", 330, 60, "C"], ["web", 390, 60, "C"], ["delete_flag", 450, 1, "N"]] },
    // Criteria Table
    "050": { recordLength: 59, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["crit_no", 7, 4, "N"], ["term_no", 11, 9, "N"], ["type", 20, 1, "C"], ["max_len", 21, 2, "N"], ["ok_article", 23, 1, "N"], ["tab_no", 24, 3, "N"], ["ok_cv", 27, 1, "N"], ["ok_pc", 28, 1, "N"], ["ok_engine", 29, 1, "N"], ["ok_driv_cab", 30, 1, "N"], ["part_lst_crit", 31, 1, "N"], ["acc_crit", 32, 1, "N"], ["multiple", 33, 1, "N"], ["term_no_abbr", 34, 9, "N"], ["term_no_unit", 43, 9, "N"], ["interval_crit", 52, 1, "N"], ["succ_crit", 53, 4, "N"], ["delete_flag", 57, 1, "N"], ["ok_axle", 58, 1, "N"]] },
    // Key Tables
    "051": { recordLength: 43, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["key_tab_no", 29, 3, "N"], ["term_no", 32, 9, "N"], ["key_tab_type", 41, 1, "C"], ["delete_flag", 42, 1, "N"]] },
    // Key Table Entries
    "052": { recordLength: 48, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["key_tab_no", 29, 3, "N"], ["key", 32, 3, "C"], ["term_no", 35, 9, "N"], ["sort_no", 44, 3, "N"], ["delete_flag", 47, 1, "N"]] },
    // Criteria Table (Logistics)
    "053": { recordLength: 59, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["crit_no", 7, 4, "N"], ["term_no", 11, 9, "N"], ["type", 20, 1, "C"], ["max_len", 21, 2, "N"], ["ok_article", 23, 1, "N"], ["tab_no", 24, 3, "N"], ["ok_cv", 27, 1, "N"], ["ok_pc", 28, 1, "N"], ["ok_engine", 29, 1, "N"], ["ok_driv_cab", 30, 1, "N"], ["part_lst_crit", 31, 1, "N"], ["acc_crit", 32, 1, "N"], ["multiple", 33, 1, "N"], ["term_no_abbr", 34, 9, "N"], ["term_no_unit", 43, 9, "N"], ["interval_crit", 52, 1, "N"], ["succ_crit", 53, 4, "N"], ["delete_flag", 57, 1, "N"], ["crit_usage", 58, 1, "N"]] },
    // Manufacturer
    "100": { recordLength: 40, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["man_no", 7, 6, "N"], ["man_code", 13, 10, "C"], ["c_term_no", 23, 9, "N"], ["pc", 32, 1, "N"], ["cv", 33, 1, "N"], ["compare", 34, 1, "N"], ["axle", 35, 1, "N"], ["engine", 36, 1, "N"], ["transmission", 37, 1, "N"], ["lcv", 38, 1, "N"], ["delete_flag", 39, 1, "N"]] },
    // Manufacturer-KBA Reference
    "103": { recordLength: 39, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["kba_no", 29, 4, "N"], ["man_no", 33, 6, "N"]] },
    // Vehicle Model Series
    "110": { recordLength: 47, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["k_mod_no", 7, 5, "N"], ["c_term_no", 12, 9, "N"], ["man_no", 21, 6, "N"], ["sort_no", 27, 3, "N"], ["mod_y_from", 30, 6, "N"], ["mod_y_to", 36, 6, "N"], ["pc", 42, 1, "N"], ["cv", 43, 1, "N"], ["axle", 44, 1, "N"], ["delete_flag", 45, 1, "N"], ["lcv", 46, 1, "N"]] },
    // Linkage Target Types – Mappings
    "115": { recordLength: 25, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["linkage_target_no", 7, 9, "N"], ["linkage_target_table", 16, 3, "N"], ["lt_type_original", 19, 3, "N"], ["lt_type_extended", 22, 3, "N"]] },
    // Vehicle types
    "120": { recordLength: 107, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["k_typ_no", 7, 9, "N"], ["c_term_no", 16, 9, "N"], ["k_mod_no", 25, 5, "N"], ["sort_no", 30, 2, "N"], ["mod_y_from", 32, 6, "N"], ["mod_y_to", 38, 6, "N"], ["kw", 44, 4, "N"], ["hp", 48, 4, "N"], ["ccm_tax", 52, 5, "N"], ["ccm_tech", 57, 5, "N"], ["lit", 62, 4, "N"], ["cyl", 66, 2, "N"], ["doors", 68, 1, "N"], ["tank_cap", 69, 4, "N"], ["voltage", 73, 2, "N"], ["abs", 75, 1, "N"], ["tcs", 76, 1, "N"], ["eng_type", 77, 3, "N"], ["fuel_mix_form", 80, 3, "N"], ["drive_type", 83, 3, "N"], ["brake_type", 86, 3, "N"], ["brake_sys", 89, 3, "N"], ["valves", 92, 2, "N"], ["fuel_type", 94, 3, "N"], ["cat_type", 97, 3, "N"], ["transm_type", 100, 3, "N"], ["body_type", 103, 3, "N"], ["delete_flag", 106, 1, "N"]] },
    // KBA type allocation
    "121": { recordLength: 129, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["kba_no", 29, 7, "C"], ["k_typ_no", 36, 9, "N"], ["body_type", 45, 3, "N"], ["abe_no", 48, 25, "C"], ["ab_efrom", 73, 6, "N"], ["stat_man", 79, 25, "C"], ["stat_type", 104, 25, "C"]] },
    // Vehicle country restriction
    "122": { recordLength: 42, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["k_typ_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["exclude", 41, 1, "N"]] },
    // TypeMine type allocation
    "123": { recordLength: 31, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["typ_mine", 7, 15, "C"], ["k_typ_no", 22, 9, "N"]] },
    // Vehicle country specifications
    "124": { recordLength: 88, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["k_typ_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["mod_y_from", 41, 6, "N"], ["mod_y_to", 47, 6, "N"], ["ccm_tax", 53, 5, "N"], ["lit", 58, 4, "N"], ["cyl", 62, 2, "N"], ["doors", 64, 1, "N"], ["tank_cap", 65, 4, "N"], ["voltage", 69, 2, "N"], ["abs", 71, 1, "N"], ["tcs", 72, 1, "N"], ["fuel_type", 73, 3, "N"], ["cat_type", 76, 3, "N"], ["transm_type", 79, 3, "N"], ["brake_type", 82, 3, "N"], ["brake_sys", 85, 3, "N"]] },
    // Engine number allocation to vehicle types
    "125": { recordLength: 62, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["k_typ_no", 29, 9, "N"], ["seq_no", 38, 3, "N"], ["eng_no", 41, 5, "N"], ["mod_y_from", 46, 6, "N"], ["mod_y_to", 52, 6, "N"], ["country_code", 58, 3, "C"], ["exclude", 61, 1, "N"]] },
    // Swiss type number allocation to vehicle types
    "126": { recordLength: 23, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["ch_typ", 7, 7, "C"], ["k_typ_no", 14, 9, "N"]] },
    // Allocation of Dutch number plate to vehicle type
    "127": { recordLength: 22, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["nl_typ", 7, 6, "C"], ["k_typ_no", 13, 9, "N"]] },
    // Allocation of Swedish number plates to vehicle types
    "128": { recordLength: 22, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["s_typ", 7, 6, "C"], ["k_typ_no", 13, 9, "N"]] },
    // Austrian NatCodes
    "129": { recordLength: 22, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["nat_code", 7, 6, "C"], ["k_typ_no", 13, 9, "N"]] },
    // Additional Descriptions to Vehicle Model Series
    "140": { recordLength: 30, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["k_mod_no", 7, 5, "N"], ["c_term_no1", 12, 9, "N"], ["c_term_no2", 21, 9, "N"]] },
    // Allocation of Model Types to Model Series
    "143": { recordLength: 29, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["kmod_no", 7, 5, "N"], ["country_code", 12, 3, "C"], ["sort_no", 15, 4, "N"], ["model_type", 19, 10, "C"]] },
    // Additional vehicle type descriptions
    "144": { recordLength: 56, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["k_typ_no", 29, 9, "N"], ["c_term_no1", 38, 9, "N"], ["ct_erm_no2", 47, 9, "N"]] },
    // Build types
    "145": { recordLength: 55, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["k_typ_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["sort_no", 41, 4, "N"], ["model_type", 45, 10, "C"]] },
    // Body Type Synonyms
    "146": { recordLength: 24, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["body_type", 7, 3, "N"], ["k_mod_no", 10, 5, "N"], ["c_term_no", 15, 9, "N"]] },
    // Drive type synonyms
    "147": { recordLength: 50, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["drive_type", 29, 3, "N"], ["k_typ_no", 32, 9, "N"], ["c_term_no", 41, 9, "N"]] },
    // Engines
    "155": { recordLength: 263, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["man_no", 7, 6, "N"], ["eng_no", 13, 5, "N"], ["eng_code", 18, 60, "C"], ["mod_y_from", 78, 6, "N"], ["mod_y_to", 84, 6, "N"], ["k_w_from", 90, 4, "N"], ["k_w_to", 94, 4, "N"], ["hp_from", 98, 4, "N"], ["hp_to", 102, 4, "N"], ["valves", 106, 2, "N"], ["cyl", 108, 2, "N"], ["compr_from", 110, 4, "N"], ["compr_to", 114, 5, "N"], ["torq_from", 119, 4, "N"], ["torq_to", 123, 5, "N"], ["cc_tax_from", 128, 5, "N"], ["cc_tax_to", 133, 5, "N"], ["cc_tech_from", 138, 5, "N"], ["cc_tech_to", 143, 5, "N"], ["lit_tax_from", 148, 4, "N"], ["lit_tax_to", 152, 4, "N"], ["lit_tech_from", 156, 4, "N"], ["lit_tech_to", 160, 4, "N"], ["eng_use", 164, 3, "N"], ["eng_design", 167, 3, "N"], ["fuel_type", 170, 3, "N"], ["fuel_mix_form", 173, 3, "N"], ["eng_asp", 176, 3, "N"], ["rp_mk_w_from", 179, 5, "N"], ["rp_mk_w_to", 184, 5, "N"], ["rpm_torq_from", 189, 5, "N"], ["rpm_torq_to", 194, 5, "N"], ["crank_bear_quant", 199, 2, "N"], ["bore", 201, 6, "N"], ["stroke", 207, 6, "N"], ["eng_type", 213, 3, "N"], ["exh_norm", 216, 3, "N"], ["cyl_design", 219, 3, "N"], ["eng_mngmnt", 222, 3, "N"], ["valve_ctrl", 225, 3, "N"], ["cool_type", 228, 3, "N"], ["sales_term", 231, 30, "C"], ["exclude", 261, 1, "N"], ["delete_flag", 262, 1, "N"]] },
    // Engine Country Restrictions
    "156": { recordLength: 15, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["eng_no", 7, 5, "N"], ["country_code", 12, 3, "C"]] },
    // Axle
    "160": { recordLength: 121, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["a_typ_no", 7, 5, "N"], ["term", 12, 30, "C"], ["kmod_no", 42, 5, "N"], ["sort_no", 47, 4, "N"], ["mod_y_from", 51, 6, "N"], ["mod_y_to", 57, 6, "N"], ["axle_type", 63, 3, "N"], ["axle_style", 66, 3, "N"], ["brake_type", 69, 3, "N"], ["axle_body", 72, 3, "N"], ["max_load_from", 75, 5, "N"], ["max_load_to", 80, 5, "N"], ["wheel_mount", 85, 3, "N"], ["tr_width", 88, 4, "N"], ["hub_width", 92, 20, "C"], ["driv_height_from", 112, 4, "N"], ["driv_height_to", 116, 4, "N"], ["delete_flag", 120, 1, "N"]] },
    // Axle-Body Types
    "161": { recordLength: 39, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["a_typ_no", 7, 5, "N"], ["country_code", 12, 3, "C"], ["sort_no", 15, 4, "N"], ["body_type", 19, 20, "C"]] },
    // Axle-Wheelbases
    "162": { recordLength: 27, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["a_typ_no", 7, 5, "N"], ["seq_no", 12, 3, "N"], ["sort_no", 15, 3, "N"], ["axle_pos", 18, 3, "C"], ["wheelbase", 21, 6, "N"]] },
    // Axle-Brake-Size
    "163": { recordLength: 38, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["a_typ_no", 7, 5, "N"], ["seq_no", 12, 3, "N"], ["brake_sze", 15, 3, "N"], ["br_term", 18, 20, "C"]] },
    // Allocation of axle types on CV types
    "164": { recordLength: 46, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["n_typ_no", 7, 9, "N"], ["seq_no", 16, 3, "N"], ["sort_no", 19, 3, "N"], ["a_typ_no", 22, 5, "N"], ["axle_pos", 27, 3, "N"], ["mod_y_from", 30, 6, "N"], ["mod_y_to", 36, 6, "N"], ["country_code", 42, 3, "C"], ["exclude", 45, 1, "N"]] },
    // Engine output and vehicle performance
    "180": { recordLength: 30, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["lnk_target_type", 7, 3, "N"], ["lnk_target_no", 10, 9, "N"], ["power_output_type", 19, 3, "C"], ["fuel_type", 22, 3, "C"], ["kw", 25, 5, "N"]] },
    // Article Table
    "200": { recordLength: 53, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["term_no", 29, 9, "N"], ["self_serv", 38, 1, "N"], ["mat_cert", 39, 1, "N"], ["remanufact", 40, 1, "N"], ["accessory", 41, 1, "N"], ["batch_size1", 42, 5, "N"], ["batch_size2", 47, 5, "N"], ["delete_flag", 52, 1, "N"]] },
    // Price Information
    "201": { recordLength: 87, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["price", 29, 10, "N"], ["pr_unit", 39, 3, "N"], ["pr_quant_unit", 42, 3, "C"], ["valid_from", 45, 8, "N"], ["valid_to", 53, 8, "N"], ["country_code", 61, 3, "C"], ["pr_type", 64, 3, "N"], ["_reserved", 67, 10, "C"], ["cur_code", 77, 3, "C"], ["disc_group", 80, 5, "C"], ["dicount", 85, 1, "N"], ["delete_flag", 86, 1, "N"]] },
    // Article Country Restrictions
    "202": { recordLength: 34, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["exclude", 32, 1, "N"], ["delete_flag", 33, 1, "N"]] },
    // Reference Numbers
    "203": { recordLength: 71, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["man_no", 29, 6, "N"], ["country_code", 35, 3, "C"], ["ref_no", 38, 22, "C"], ["exclude", 60, 1, "N"], ["sort_no", 61, 5, "N"], ["additive", 66, 1, "N"], ["reference_info", 67, 3, "C"], ["delete_flag", 70, 1, "N"]] },
    // Superseding Articles
    "204": { recordLength: 61, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["supers_no", 32, 22, "C"], ["exclude", 54, 1, "N"], ["sort_no", 55, 5, "N"], ["delete_flag", 60, 1, "N"]] },
    // Parts Lists
    "205": { recordLength: 63, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["part_gen_art_no", 29, 5, "N"], ["seq_no", 34, 3, "N"], ["part_no", 37, 22, "C"], ["quantity", 59, 3, "N"], ["delete_flag", 62, 1, "N"]] },
    // Article Information
    "206": { recordLength: 51, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["_reserved", 29, 5, "C"], ["country_code", 34, 3, "C"], ["sort_no", 37, 2, "N"], ["inf_type", 39, 3, "N"], ["first_page", 42, 1, "N"], ["txt_mod_no", 43, 6, "C"], ["exclude", 49, 1, "N"], ["delete_flag", 50, 1, "N"]] },
    // Trade Numbers
    "207": { recordLength: 75, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["trade_no", 32, 35, "C"], ["exclude", 67, 1, "N"], ["first_page", 68, 1, "N"], ["sort_no", 69, 5, "N"], ["delete_flag", 74, 1, "N"]] },
    // Parts List Criteria
    "208": { recordLength: 69, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["_reserved", 29, 3, "C"], ["seq_no", 32, 5, "N"], ["sort_no", 37, 3, "N"], ["crit_no", 40, 4, "N"], ["crit_val", 44, 20, "C"], ["_reserved", 64, 1, "C"], ["seq_no1", 65, 3, "N"], ["delete_flag", 68, 1, "N"]] },
    // GTIN
    "209": { recordLength: 48, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["gtin", 32, 14, "C"], ["exclude", 46, 1, "N"], ["delete_flag", 47, 1, "N"]] },
    // Article Criteria
    "210": { recordLength: 67, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["_reserved", 29, 5, "C"], ["country_code", 34, 3, "C"], ["sort_no", 37, 3, "N"], ["crit_no", 40, 4, "N"], ["crit_val", 44, 20, "C"], ["first_page", 64, 1, "N"], ["exclude", 65, 1, "N"], ["delete_flag", 66, 1, "N"]] },
    // Article to Generic Article Allocation
    "211": { recordLength: 35, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["delete_flag", 34, 1, "N"]] },
    // Country-Specific Article-data
    "212": { recordLength: 54, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["quant_unit", 32, 5, "N"], ["quant_per_unit", 37, 5, "N"], ["art_stat", 42, 3, "N"], ["status_dat", 45, 8, "N"], ["delete_flag", 53, 1, "N"]] },
    // Article Criteria (Logistics)
    "213": { recordLength: 61, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["sort_no", 32, 3, "N"], ["crit_no", 35, 4, "N"], ["crit_val", 39, 20, "C"], ["first_page", 59, 1, "N"], ["exclude", 60, 1, "N"]] },
    // Article Packaging Items
    "214": { recordLength: 122, columns: [["pack_art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["pack_gtin", 29, 14, "N"], ["amount", 43, 6, "N"], ["incl_art_no", 49, 22, "C"], ["incl_pack_art_no", 71, 22, "C"], ["pack_height", 93, 4, "N"], ["pack_width", 97, 4, "N"], ["pack_depth", 101, 4, "N"], ["pack_weight", 105, 9, "N"], ["pack_weight_var", 114, 2, "N"], ["stacking_factor", 116, 3, "N"], ["packaging_type", 119, 3, "C"]] },
    // Parts Lists Country Restrictions
    "215": { recordLength: 37, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["seq_no", 29, 3, "N"], ["country_code", 32, 3, "C"], ["exclude", 35, 1, "N"], ["delete_flag", 36, 1, "N"]] },
    // Article Packaging Items – Country Restrictions
    "216": { recordLength: 32, columns: [["pack_art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"]] },
    // Allocation of Parts-List-Coordinates to Context-sensitive Graphics
    "217": { recordLength: 51, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["seq_no", 29, 3, "N"], ["doc_no", 32, 9, "N"], ["doc_type", 41, 2, "N"], ["lang_no", 43, 3, "N"], ["coord_no", 46, 4, "N"], ["delete_flag", 50, 1, "N"]] },
    // Packaging Items Lot Sizes
    "218": { recordLength: 38, columns: [["item_no", 0, 22, "C"], ["art_switch", 22, 1, "C"], ["brand_no", 23, 4, "N"], ["_tbl", 27, 3, "N"], ["lot_size", 30, 4, "N"], ["recipient_id", 34, 4, "C"]] },
    // Accessory lists (VKN_VALUE)
    "222": { recordLength: 83, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["lnk_type", 29, 1, "N"], ["lnk_val", 30, 6, "N"], ["seq_no", 36, 3, "N"], ["sort_no", 39, 3, "N"], ["acc_art_no", 42, 22, "C"], ["quantity", 64, 3, "N"], ["acc_gen_art_no", 67, 5, "N"], ["_reserved", 72, 1, "C"], ["term_no", 73, 9, "N"], ["delete_flag", 82, 1, "N"]] },
    // Accessory Lists Criteria
    "228": { recordLength: 67, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["country_code", 29, 3, "C"], ["seq_no1", 32, 3, "N"], ["sort_no1", 35, 3, "N"], ["seq_no", 38, 3, "N"], ["crit_no", 41, 4, "N"], ["crit_val", 45, 20, "C"], ["exclude", 65, 1, "N"], ["delete_flag", 66, 1, "N"]] },
    // Graphics / Documents
    "231": { recordLength: 400, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["doc_no", 29, 9, "N"], ["lang_no", 38, 3, "N"], ["doc_name", 41, 30, "C"], ["doc_content_type", 71, 3, "N"], ["doc_term_norm", 74, 3, "N"], ["width", 77, 4, "N"], ["height", 81, 4, "N"], ["colors", 85, 3, "N"], ["doc_type", 88, 2, "N"], ["term_no", 90, 9, "N"], ["delete_flag", 99, 1, "N"], ["url", 100, 300, "C"]] },
    // Allocation of Graphics to Article Numbers
    "232": { recordLength: 47, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["sort_no", 29, 2, "N"], ["country_code", 31, 3, "C"], ["exclude", 34, 1, "N"], ["doc_no", 35, 9, "N"], ["doc_type", 44, 2, "N"], ["delete_flag", 46, 1, "N"]] },
    // Context Sensitive Graphics
    "233": { recordLength: 46, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["doc_no", 7, 9, "N"], ["doc_type", 16, 2, "N"], ["coord_no", 18, 4, "N"], ["seq_no", 22, 3, "N"], ["lang_no", 25, 3, "N"], ["type", 28, 1, "N"], ["x1", 29, 4, "N"], ["y1", 33, 4, "N"], ["x2", 37, 4, "N"], ["y2", 41, 4, "N"], ["delete_flag", 45, 1, "N"]] },
    // TecDoc Search Structure
    "301": { recordLength: 60, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["node_id", 29, 7, "N"], ["tree_typ_no", 36, 3, "N"], ["level", 39, 2, "N"], ["node_parent_i", 41, 7, "N"], ["sort_no", 48, 2, "N"], ["term_no", 50, 9, "N"], ["gen_art_ok", 59, 1, "N"]] },
    // Allocation of GenArt to Search Structure
    "302": { recordLength: 43, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["node_id", 29, 7, "N"], ["sort_no", 36, 2, "N"], ["gen_art_no", 38, 5, "N"]] },
    // Allocation of Criteria to the Search Structure
    "304": { recordLength: 46, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["node_id", 7, 7, "N"], ["gen_art_no", 14, 5, "N"], ["sort_no", 19, 3, "N"], ["crit_no", 22, 4, "N"], ["crit_val", 26, 20, "C"]] },
    // Quick-start Icons
    "305": { recordLength: 50, columns: [["brand_no", 0, 4, "N"], ["table_no", 4, 3, "N"], ["qs_id", 7, 4, "N"], ["term_no", 11, 9, "N"], ["doc_name", 20, 30, "C"]] },
    // Allocation of Quick-start Icons to Product Areas
    "306": { recordLength: 17, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["tree_typ_no", 7, 3, "N"], ["qs_id", 10, 4, "N"], ["sort_no", 14, 3, "N"]] },
    // The Allocation of Quick-start Icons to Nodes/Leaves within one Product
    "307": { recordLength: 24, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["tree_typ_no", 7, 3, "N"], ["qs_id", 10, 4, "N"], ["node_id", 14, 7, "N"], ["sort_no", 21, 3, "N"]] },
    // Generic Articles
    "320": { recordLength: 41, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["gen_art_no", 7, 5, "N"], ["norm_term_no", 12, 5, "N"], ["ass_grp_no", 17, 4, "N"], ["usage_no", 21, 4, "N"], ["term_no", 25, 9, "N"], ["ok_pc", 34, 1, "N"], ["ok_cv", 35, 1, "N"], ["ok_eng", 36, 1, "N"], ["ok_universal", 37, 1, "N"], ["ok_ind", 38, 1, "N"], ["delete_flag", 39, 1, "N"], ["ok_axle", 40, 1, "N"]] },
    // Standardised Article Description
    "323": { recordLength: 43, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["norm_term_no", 29, 5, "N"], ["term_no", 34, 9, "N"]] },
    // Assembly Groups
    "324": { recordLength: 42, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["ass_grp_no", 29, 4, "N"], ["term_no", 33, 9, "N"]] },
    // Purpose of Use
    "325": { recordLength: 42, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["usage_no", 29, 4, "N"], ["term_no", 33, 9, "N"]] },
    // Generic Article Synonyms
    "327": { recordLength: 100, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["seq_no", 34, 3, "N"], ["lang_no", 37, 3, "N"], ["term", 40, 60, "C"]] },
    // Mandatory Criteria
    "328": { recordLength: 47, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["seq_no", 34, 3, "N"], ["_reserved", 37, 3, "C"], ["crit_no", 40, 4, "N"], ["only_art", 44, 1, "N"], ["only_lnk", 45, 1, "N"], ["exclude", 46, 1, "N"]] },
    // Proposed Criteria
    "329": { recordLength: 47, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["seq_no", 34, 3, "N"], ["_reserved", 37, 3, "C"], ["crit_no", 40, 4, "N"], ["art", 44, 1, "N"], ["lnk", 45, 1, "N"], ["exclude", 46, 1, "N"]] },
    // Allocation of Criteria Values to GA Criteria (until Reference Data version
    "330": { recordLength: 21, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["gen_art_no", 7, 5, "N"], ["seq_no", 12, 3, "N"], ["sort_no", 15, 3, "N"], ["crit_val", 18, 3, "C"]] },
    // Criteria allocated to Generic Articles
    "331": { recordLength: 22, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["gen_art_no", 7, 5, "N"], ["sort_no", 12, 4, "N"], ["crit_no", 16, 4, "N"], ["usage", 20, 1, "N"], ["only_article", 21, 1, "N"]] },
    // Allocation of Criteria Values to GA Criteria (new TA DQM standard)
    "332": { recordLength: 19, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["gen_art_no", 7, 5, "N"], ["crit_no", 12, 4, "N"], ["crit_val", 16, 3, "C"]] },
    // Criteria constraints
    "333": { recordLength: 119, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["crit_no", 7, 4, "N"], ["crit_no_type", 11, 3, "C"], ["gen_art_no", 14, 5, "N"], ["constraint", 19, 100, "C"]] },
    // Generic Articles requiring a Safety data Sheet
    "334": { recordLength: 39, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["_reserved", 7, 27, "C"], ["gen_art_no", 34, 5, "N"]] },
    // GenArt Attribute Sorting (new from Data Release DR2450)
    "335": { recordLength: 33, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["genart_no", 7, 5, "N"], ["sorting_block_no", 12, 4, "N"], ["term_no", 16, 9, "N"], ["sort_no", 25, 3, "N"], ["crit_no", 28, 4, "N"], ["_reserved", 32, 1, "N"]] },
    // DQM – Generic Articles and Engine Types Permission
    "340": { recordLength: 15, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["gen_art_no", 7, 5, "N"], ["engine_type", 12, 3, "C"]] },
    // Article linkage
    "400": { recordLength: 56, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnk_target_no", 37, 9, "N"], ["seq_no", 46, 9, "N"], ["delete_flag", 55, 1, "N"]] },
    // Search menu information texts
    "401": { recordLength: 72, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnktarget_no", 37, 9, "N"], ["seq_no", 46, 9, "N"], ["sort_no", 55, 2, "N"], ["country_code", 57, 3, "C"], ["inf_type", 60, 3, "N"], ["first_page", 63, 1, "N"], ["txt_mod_no", 64, 6, "C"], ["exclude", 70, 1, "N"], ["delete_flag", 71, 1, "N"]] },
    // Country restriction of the linkage
    "403": { recordLength: 60, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnk_target_no", 37, 9, "N"], ["seq_no", 46, 9, "N"], ["country_code", 55, 3, "C"], ["exclude", 58, 1, "N"], ["delete_flag", 59, 1, "N"]] },
    // Sorting of the linkage
    "404": { recordLength: 56, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnk_target_no", 37, 9, "N"], ["sort_no", 46, 9, "N"], ["delete_flag", 55, 1, "N"]] },
    // Linkage attributes
    "410": { recordLength: 88, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnk_target_no", 37, 9, "N"], ["seq_no", 46, 9, "N"], ["sort_no", 55, 3, "N"], ["crit_no", 58, 4, "N"], ["crit_val", 62, 20, "C"], ["first_page", 82, 1, "N"], ["country_code", 83, 3, "C"], ["exclude", 86, 1, "N"], ["delete_flag", 87, 1, "N"]] },
    // Linkage-dependent graphics/documents
    "432": { recordLength: 73, columns: [["art_no", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["gen_art_no", 29, 5, "N"], ["lnk_target_type", 34, 3, "N"], ["lnk_target_no", 37, 9, "N"], ["seq_no", 46, 9, "N"], ["country_code", 55, 3, "C"], ["sort_no", 58, 2, "N"], ["doc_no", 60, 9, "N"], ["doc_type", 69, 2, "N"], ["exclude", 71, 1, "N"], ["delete_flag", 72, 1, "N"]] },
    // CV types
    "532": { recordLength: 104, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["k_mod_no", 38, 5, "N"], ["sort_no", 43, 4, "N"], ["c_term_no", 47, 9, "N"], ["mod_y_from", 56, 6, "N"], ["mod_y_to", 62, 6, "N"], ["body_type", 68, 3, "N"], ["eng_type", 71, 3, "N"], ["kw_from", 74, 4, "N"], ["kw_to", 78, 4, "N"], ["hp_from", 82, 4, "N"], ["hp_to", 86, 4, "N"], ["ccm_tech", 90, 5, "N"], ["tonnage", 95, 5, "N"], ["axle_config", 100, 3, "N"], ["delete_flag", 103, 1, "N"]] },
    // CV types country restrictions
    "533": { recordLength: 42, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["exclude", 41, 1, "N"]] },
    // CV country specific deviations
    "534": { recordLength: 53, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["country_code", 38, 3, "C"], ["mod_y_from", 41, 6, "N"], ["mod_y_to", 47, 6, "N"]] },
    // CV secondary types
    "535": { recordLength: 116, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["sort_no", 41, 3, "N"], ["term", 44, 60, "C"], ["mod_y_from", 104, 6, "N"], ["mod_y_to", 110, 6, "N"]] },
    // CV secondary type country restrictions
    "536": { recordLength: 45, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["country_code", 41, 3, "C"], ["exclude", 44, 1, "N"]] },
    // CV types engine mapping
    "537": { recordLength: 65, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 3, "N"], ["eng_no", 44, 5, "N"], ["mod_y_from", 49, 6, "N"], ["mod_y_to", 55, 6, "N"], ["country_code", 61, 3, "C"], ["exclude", 64, 1, "N"]] },
    // Mapping of CV to CV-ID numbers
    "538": { recordLength: 46, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["man_id_no", 41, 5, "N"]] },
    // Country restriction of the mapping of CV to CV-ID numbers
    "539": { recordLength: 50, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["man_id_no", 41, 5, "N"], ["country_code", 46, 3, "C"], ["exclude", 49, 1, "N"]] },
    // CV types voltages
    "540": { recordLength: 49, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["volt", 43, 2, "N"], ["country_code", 45, 3, "C"], ["exclude", 48, 1, "N"]] },
    // CV Driver Cabs
    "541": { recordLength: 120, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["driv_cab_no", 7, 5, "N"], ["man_no", 12, 6, "N"], ["k_mod_no", 18, 5, "N"], ["cab_design", 23, 30, "C"], ["c_term_no", 53, 9, "N"], ["_reserved", 62, 21, "C"], ["size", 83, 3, "N"], ["mod_y_from", 86, 6, "N"], ["mod_y_to", 92, 6, "N"], ["length", 98, 7, "N"], ["height", 105, 7, "N"], ["width", 112, 7, "N"], ["delete_flag", 119, 1, "N"]] },
    // CV Driver Cab Country Restrictions
    "542": { recordLength: 38, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["driv_cab_no", 29, 5, "N"], ["country_code", 34, 3, "C"], ["exclude", 37, 1, "N"]] },
    // Mapping of driver cabs to CVs
    "543": { recordLength: 64, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["driv_cab_no", 43, 5, "N"], ["mod_y_from", 48, 6, "N"], ["mod_y_to", 54, 6, "N"], ["country_code", 60, 3, "C"], ["exclude", 63, 1, "N"]] },
    // Transmission
    "544": { recordLength: 90, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["transm_no", 7, 5, "N"], ["man_no", 12, 6, "N"], ["code", 18, 30, "C"], ["transm_type", 48, 3, "N"], ["mod_y_from", 51, 6, "N"], ["mod_y_to", 57, 6, "N"], ["tr_min", 63, 5, "N"], ["tr_max", 68, 5, "N"], ["tr_inv", 73, 5, "N"], ["transm_id", 78, 10, "C"], ["speeds", 88, 2, "N"]] },
    // Transmission Country Restrictions
    "545": { recordLength: 38, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["transm_no", 29, 5, "N"], ["country_code", 34, 3, "C"], ["exclude", 37, 1, "N"]] },
    // Mapping of transmission to CVs
    "546": { recordLength: 64, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["transm_no", 43, 5, "N"], ["mod_y_from", 48, 6, "N"], ["mod_y_to", 54, 6, "N"], ["country_code", 60, 3, "C"], ["exclude", 63, 1, "N"]] },
    // CV wheelbase
    "550": { recordLength: 56, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["wheel_base", 43, 6, "N"], ["axle_pos", 49, 3, "N"], ["country_code", 52, 3, "C"], ["exclude", 55, 1, "N"]] },
    // CV suspension
    "551": { recordLength: 53, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["susp_type", 43, 3, "N"], ["axle_pos", 46, 3, "N"], ["country_code", 49, 3, "C"], ["exclude", 52, 1, "N"]] },
    // CV tyres
    "552": { recordLength: 53, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["tyre_type", 43, 3, "N"], ["axle_pos", 46, 3, "N"], ["country_code", 49, 3, "C"], ["exclude", 52, 1, "N"]] },
    // CV chassis
    "553": { recordLength: 57, columns: [["_reserved", 0, 22, "C"], ["brand_no", 22, 4, "N"], ["_tbl", 26, 3, "N"], ["n_typ_no", 29, 9, "N"], ["n_typ_sub_no", 38, 3, "N"], ["seq_no", 41, 2, "N"], ["chassis", 43, 10, "C"], ["country_code", 53, 3, "C"], ["exclude", 56, 1, "N"]] },
    // CV Producer-IDs
    "554": { recordLength: 39, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["man_id_no", 7, 5, "N"], ["man_no", 12, 6, "N"], ["man_id", 18, 20, "C"], ["delete_flag", 38, 1, "N"]] },
    // CV Producer-Ids Country Restrictions
    "555": { recordLength: 16, columns: [["brand_no", 0, 4, "N"], ["_tbl", 4, 3, "N"], ["man_id_no", 7, 5, "N"], ["country_code", 12, 3, "C"], ["exclude", 15, 1, "N"]] },
};

// derived columns added while loading (base data itself is never changed):
export const derivedColumns: Record<string, string[]> = {
    "203": ["regexp_replace(upper(ref_no), '[^A-Z0-9]', '', 'g') AS ref_norm"]
};

// derived tables rebuilt after the base tables are loaded:
export const derivedTables: { name: string; requires: string[]; sql: string }[] = [
    {
        name: "art_ktypes",
        requires: ["t400"],
        sql: `CREATE TABLE art_ktypes AS
              SELECT brand_no, art_no, list(DISTINCT lnk_target_no) AS ktypes, count(DISTINCT lnk_target_no) AS n_ktypes
              FROM t400 WHERE lnk_target_type = 2
              GROUP BY 1, 2`
    }
];