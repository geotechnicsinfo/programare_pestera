/* ============================================================
   Programare laborator geotehnic — script.js
   Aplicație locală (HTML + CSS + JS), salvare în localStorage.
   Structură:
     1) 'use strict'
     2) SEED_DATA  — programul inițial Peștera (91 probe), generat din Excel
     3) Logica aplicației
   ============================================================ */
'use strict';

const SEED_DATA = [
  {"id": "s001", "foraj": "D23", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s002", "foraj": "D23", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s003", "foraj": "D24", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s004", "foraj": "D24", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s005", "foraj": "D25", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s006", "foraj": "D25", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s007", "foraj": "D26", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s008", "foraj": "D27", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s009", "foraj": "D27", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s010", "foraj": "D27", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s011", "foraj": "D27", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s012", "foraj": "D20", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s013", "foraj": "D20", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s014", "foraj": "D21", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s015", "foraj": "D21", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s016", "foraj": "D22", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s017", "foraj": "D22", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s018", "foraj": "D49", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s019", "foraj": "D49", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s020", "foraj": "D50", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s021", "foraj": "D50", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s022", "foraj": "D52", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s023", "foraj": "D52", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s024", "foraj": "D53", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s025", "foraj": "D53", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s026", "foraj": "D54", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s027", "foraj": "D54", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s028", "foraj": "D56", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s029", "foraj": "D56", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s030", "foraj": "D44", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s031", "foraj": "D44", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s032", "foraj": "D45", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s033", "foraj": "D45", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s034", "foraj": "D46", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s035", "foraj": "D46", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s036", "foraj": "D47", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s037", "foraj": "D47", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s038", "foraj": "D48", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s039", "foraj": "D48", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s040", "foraj": "D51", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s041", "foraj": "D51", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s042", "foraj": "D7", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s043", "foraj": "D7", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s044", "foraj": "D14", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s045", "foraj": "D14", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s046", "foraj": "D15", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s047", "foraj": "D15", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s048", "foraj": "D16", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "todo", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s049", "foraj": "D16", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s050", "foraj": "D17", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s051", "foraj": "D17", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s052", "foraj": "D43", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s053", "foraj": "D43", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s054", "foraj": "D11", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s055", "foraj": "D11", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s056", "foraj": "D12", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s057", "foraj": "D12", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s058", "foraj": "D13", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s059", "foraj": "D18", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s060", "foraj": "D18", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s061", "foraj": "D19", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s062", "foraj": "D19", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s063", "foraj": "D29", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s064", "foraj": "D30", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s065", "foraj": "D30", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s066", "foraj": "D31", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s067", "foraj": "D31", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s068", "foraj": "D59", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s069", "foraj": "D59", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s070", "foraj": "D60", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s071", "foraj": "D60", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s072", "foraj": "D32", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s073", "foraj": "D32", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s074", "foraj": "D33", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "todo", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s075", "foraj": "D34", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s076", "foraj": "D34", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s077", "foraj": "D62", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s078", "foraj": "D62", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s079", "foraj": "D62", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s080", "foraj": "D63", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s081", "foraj": "D35", "proba": "1", "adancime": "0.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s082", "foraj": "D35", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s083", "foraj": "D36", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "todo", "edo_inund_init": "todo", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s084", "foraj": "D37", "proba": "3", "adancime": "2.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s085", "foraj": "D37", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s086", "foraj": "D96", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s087", "foraj": "D96", "proba": "4", "adancime": "3.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "todo", "edo_nat": "todo", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s088", "foraj": "D97", "proba": "1", "adancime": "0.9", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s089", "foraj": "D97", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""},
  {"id": "s090", "foraj": "D98", "proba": "2", "adancime": "1.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "todo", "forfecare_cu": "todo", "observatii": "", "updated": ""},
  {"id": "s091", "foraj": "D98", "proba": "5", "adancime": "4.5", "descriere": "", "granulometrie": "todo", "umiditate": "todo", "atterberg": "todo", "rho_s": "none", "edo_nat": "none", "edo_inund_init": "none", "edo_inund_300": "none", "forfecare_cu": "none", "observatii": "", "updated": ""}
];


/* ============================================================
   Logica aplicației „Programare laborator geotehnic”
   (SEED_DATA este definit mai sus, în același fișier script.js)
   ============================================================ */

/* ---------- Configurare ---------- */
const STORAGE_KEY = 'bbc_lab_programare_v1';

/* Ordinea și definiția încercărilor de laborator.
   ► Pentru a adăuga o încercare nouă (ex. triaxial, Proctor, CBR…),
     vezi README.md, secțiunea „Cum adaug încercări noi”.
   Câmpuri: key (cheia internă), short (text scurt în antet),
            sub (rând secundar în antet), full (titlu complet / tooltip),
            html (opțional, HTML pentru antet — folosit la ρs).        */
const TESTS = [
  { key: 'granulometrie',  short: 'Granulo.',  sub: '',          full: 'Granulometrie' },
  { key: 'umiditate',      short: 'Umiditate', sub: 'w',         full: 'Umiditate (w)' },
  { key: 'atterberg',      short: 'Atterberg', sub: 'wL · wP · IP', full: 'Limite Atterberg' },
  { key: 'rho_s',          short: 'ρ',         sub: 'dens. solid', full: 'ρs – densitatea particulelor solide', html: '&rho;<sub>s</sub>' },
  { key: 'edo_nat',        short: 'Edo',       sub: 'natural',   full: 'Edometru natural' },
  { key: 'edo_inund_init', short: 'Edo',       sub: 'inund. ini.', full: 'Edometru inundat inițial' },
  { key: 'edo_inund_300',  short: 'Edo',       sub: 'inund. 300', full: 'Edometru inundat la 300 kPa' },
  { key: 'forfecare_cu',   short: 'FD',        sub: 'CU-nat',    full: 'Forfecare directă CU-nat' },
];

const STATUSES = ['none', 'todo', 'progress', 'done', 'issue'];

const STATUS_LABEL = {
  none:     'Nu se face',
  todo:     'De făcut',
  progress: 'În lucru',
  done:     'Terminat',
  issue:    'Problemă / de verificat',
};

const STATUS_CLASS = {
  none:     'st-none',
  todo:     'st-todo',
  progress: 'st-progress',
  done:     'st-done',
  issue:    'st-issue',
};

/* Starea agregată a unei probe (badge-ul din coloana „Stare”). */
const OVERALL_LABEL = {
  empty:    'Fără încercări',
  todo:     'De făcut',
  progress: 'În lucru',
  done:     'Terminat',
  issue:    'Problemă',
};

const OVERALL_BADGE = {
  empty:    'badge-empty',
  todo:     'badge-todo',
  progress: 'badge-progress',
  done:     'badge-done',
  issue:    'badge-issue',
};

const OVERALL_ORDER = { issue: 0, progress: 1, todo: 2, done: 3, empty: 4 };

/* ---------- Stare aplicație ---------- */
let samples = [];
let sortState = { key: null, dir: 1 };
const filters = { search: '', foraj: '', status: '' };
let saveTimer = null;
let toastTimer = null;
let modalCb = null;
let storageOK = true;

/* ============================================================
   STAREA AGREGATĂ A UNEI PROBE
   Regulă: o probă este „Terminat” doar dacă are cel puțin o
   încercare activă (≠ „Nu se face”) și TOATE încercările active
   sunt „Terminat”. Încercările „Nu se face” se ignoră.
   Prioritate: Problemă > În lucru > De făcut > Terminat > goală.
   ============================================================ */
function overall(s) {
  let hasIssue = false, hasProgress = false, hasTodo = false, hasDone = false;
  for (const t of TESTS) {
    const v = s[t.key];
    if (!v || v === 'none') continue;          // „Nu se face” → ignorat
    if (v === 'issue') hasIssue = true;
    else if (v === 'progress') hasProgress = true;
    else if (v === 'todo') hasTodo = true;
    else if (v === 'done') hasDone = true;
  }
  if (hasIssue) return 'issue';
  if (hasProgress) return 'progress';
  if (hasTodo) return 'todo';
  if (hasDone) return 'done';
  return 'empty';
}

/* ---------- Utilitare ---------- */
function uid() {
  return 's' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36).padStart(3, '0');
}

/* Elimină diacriticele și normalizează pentru căutare / potrivire antet. */
function dediac(str) {
  return String(str == null ? '' : str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const _collator = new Intl.Collator('ro', { numeric: true, sensitivity: 'base' });
function natCmp(a, b) {
  return _collator.compare(String(a == null ? '' : a), String(b == null ? '' : b));
}

/* Comparație numerică; valorile fără număr trec la final. */
function numCmp(a, b) {
  const x = parseFloat(a), y = parseFloat(b);
  const ax = isNaN(x), ay = isNaN(y);
  if (ax && ay) return 0;
  if (ax) return 1;
  if (ay) return -1;
  return x - y;
}

function fmtDate(v) {
  if (!v) return '—';
  const d = new Date(v);
  if (isNaN(d.getTime())) return String(v);
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function dateStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}`;
}

function download(content, filename, mime) {
  const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setText(id, v) {
  const el = document.getElementById(id);
  if (el) el.textContent = v;
}

function byId(id) {
  return samples.find((x) => x.id === id);
}

/* ---------- Model probă ---------- */
/* Normalizează un obiect oarecare la forma internă (toate câmpurile string,
   toate statusurile valide). Folosit la încărcare / import. */
function coerce(raw) {
  const s = (raw && typeof raw === 'object') ? raw : {};
  const out = {
    id:        s.id ? String(s.id) : uid(),
    foraj:     s.foraj == null ? '' : String(s.foraj),
    proba:     s.proba == null ? '' : String(s.proba),
    adancime:  s.adancime == null ? '' : String(s.adancime),
    descriere: s.descriere == null ? '' : String(s.descriere),
    observatii: s.observatii == null ? '' : String(s.observatii),
    updated:   s.updated == null ? '' : String(s.updated),
  };
  for (const t of TESTS) {
    out[t.key] = STATUSES.includes(s[t.key]) ? s[t.key] : 'none';
  }
  return out;
}

/* Probă nouă goală. În acest set, granulometria, umiditatea și limitele
   Atterberg se fac pe toate probele → implicit „De făcut”. */
function blankSample() {
  const s = {
    id: uid(),
    foraj: '', proba: '', adancime: '',
    descriere: '', observatii: '',
    updated: new Date().toISOString(),
  };
  for (const t of TESTS) s[t.key] = 'none';
  s.granulometrie = 'todo';
  s.umiditate = 'todo';
  s.atterberg = 'todo';
  return s;
}

function stamp(s) {
  s.updated = new Date().toISOString();
}

/* Interpretează un text liber (din CSV) ca status. */
function normalizeStatus(raw) {
  const v = dediac(raw);
  if (v === '' || v === '-' || v === '—' || v === 'nu' || v === 'n' || v === 'nu se face') return 'none';
  if (v.includes('problem') || v.includes('verific')) return 'issue';
  if (v.includes('lucru') || v.includes('progres') || v.includes('wip') || v.includes('curs')) return 'progress';
  if (v.includes('termin') || v.includes('finaliz') || v.includes('gata') || v.includes('done') || v === 'ok') return 'done';
  if (v === 'x' || v === 'da' || v === 'd' || v === '✓' || v === 'de facut' || v === 'todo' || v.includes('program')) return 'todo';
  return 'none';
}

/* ---------- Persistență (localStorage) ---------- */
function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) { samples = arr.map(coerce); return; }
    }
  } catch (e) {
    storageOK = false;
  }
  // Prima rulare (sau date invalide / indisponibile): se încarcă programul Peștera.
  samples = SEED_DATA.map(coerce);
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
    flashSaved();
  } catch (e) {
    storageOK = false;
    toast('Nu am putut salva local. Servește aplicația printr-un server (vezi README) sau exportă un backup JSON.', 'warn');
  }
}

function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 350);
}

function flashSaved() {
  const el = document.getElementById('autosave');
  if (!el) return;
  el.classList.remove('flash');
  void el.offsetWidth;          // reflow pentru a reporni animația
  el.classList.add('flash');
  setText('autosave-text', 'Salvat local');
}

/* ============================================================
   RANDARE
   ============================================================ */
const metaCols = [
  { key: 'foraj',     label: 'Foraj',           sortable: true },
  { key: 'proba',     label: 'Probă',           sortable: true },
  { key: 'adancime',  label: 'Adânc. (m)',      sortable: true },
  { key: 'overall',   label: 'Stare',           sortable: true },
  { key: 'descriere', label: 'Descriere probă', sortable: false },
];

function render() {
  buildHead();
  refreshForajOptions();
  renderBody();
  updateSummary();
  syncCards();
  syncStickyOffsets();
}

function thMeta(col) {
  const sortable = col.sortable !== false;
  let cls = 'col-' + col.key + (sortable ? ' sortable' : '');
  let arrow = '';
  if (sortable && sortState.key === col.key) {
    arrow = ` <span class="sort-arrow">${sortState.dir === 1 ? '▲' : '▼'}</span>`;
  }
  const dataAttr = sortable ? ` data-sort="${col.key}"` : '';
  return `<th class="${cls}"${dataAttr}>${esc(col.label)}${arrow}</th>`;
}

function buildHead() {
  const thead = document.getElementById('thead');
  if (!thead) return;
  let html = '<tr>';
  for (const col of metaCols) html += thMeta(col);
  for (const t of TESTS) {
    const abbr = t.html ? t.html : esc(t.short);
    const sub = t.sub ? `<span class="test-sub">${esc(t.sub)}</span>` : '';
    html += `<th class="col-test col-status-head" title="${esc(t.full)}"><span class="test-abbr">${abbr}</span>${sub}</th>`;
  }
  html += `<th class="col-obs">Observații laborator</th>`;
  const upArrow = sortState.key === 'updated' ? ` <span class="sort-arrow">${sortState.dir === 1 ? '▲' : '▼'}</span>` : '';
  html += `<th class="col-data sortable" data-sort="updated">Actualizat${upArrow}</th>`;
  html += `<th class="col-actiuni">·</th>`;
  html += '</tr>';
  thead.innerHTML = html;

  thead.querySelectorAll('th[data-sort]').forEach((el) => {
    el.addEventListener('click', () => setSort(el.getAttribute('data-sort')));
  });
}

function setSort(key) {
  if (sortState.key === key) sortState.dir = -sortState.dir;
  else { sortState.key = key; sortState.dir = 1; }
  render();
}

function renderBody() {
  const tbody = document.getElementById('tbody');
  const emptyState = document.getElementById('empty-state');
  if (!tbody) return;

  let list = samples.filter(passesFilters);
  list = sortSamples(list);

  if (list.length === 0) {
    tbody.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
  } else {
    if (emptyState) emptyState.hidden = true;
    tbody.innerHTML = list.map(rowHtml).join('');
    autosizeAll();
  }
  setText('footer-count', `${list.length} / ${samples.length} probe`);
}

function passesFilters(s) {
  if (filters.foraj && s.foraj !== filters.foraj) return false;
  if (filters.status && overall(s) !== filters.status) return false;
  if (filters.search) {
    const hay = dediac([
      s.foraj, s.proba, s.foraj + '-' + s.proba, s.foraj + s.proba,
      s.descriere, s.observatii, s.adancime,
    ].join(' '));
    if (!hay.includes(dediac(filters.search))) return false;
  }
  return true;
}

function sortSamples(list) {
  const { key, dir } = sortState;
  if (!key) return list;
  const arr = list.slice();
  arr.sort((a, b) => {
    let r;
    if (key === 'foraj')            r = natCmp(a.foraj, b.foraj);
    else if (key === 'overall')     r = OVERALL_ORDER[overall(a)] - OVERALL_ORDER[overall(b)];
    else if (key === 'proba' || key === 'adancime') r = numCmp(a[key], b[key]);
    else if (key === 'updated')     r = (Date.parse(a.updated) || 0) - (Date.parse(b.updated) || 0);
    else                            r = natCmp(a[key], b[key]);
    return r * dir;
  });
  return arr;
}

function rowHtml(s) {
  const ov = overall(s);
  let html = `<tr data-id="${esc(s.id)}">`;

  html += `<td class="meta col-foraj"><input type="text" data-field="foraj" value="${esc(s.foraj)}" placeholder="ex. D23" /></td>`;
  html += `<td class="meta col-proba"><input type="text" data-field="proba" value="${esc(s.proba)}" placeholder="nr." /></td>`;
  html += `<td class="meta col-adancime"><input type="text" data-field="adancime" value="${esc(s.adancime)}" placeholder="0.0" /></td>`;
  html += `<td class="col-stare"><span class="row-badge ${OVERALL_BADGE[ov]}">${esc(OVERALL_LABEL[ov])}</span></td>`;
  html += `<td class="meta col-descriere"><textarea data-field="descriere" rows="1" placeholder="descriere probă…">${esc(s.descriere)}</textarea></td>`;

  for (const t of TESTS) {
    const st = s[t.key];
    const cls = STATUS_CLASS[st] || 'st-none';
    let opts = '';
    for (const code of STATUSES) {
      opts += `<option value="${code}"${code === st ? ' selected' : ''}>${esc(STATUS_LABEL[code])}</option>`;
    }
    html += `<td class="status-cell ${cls}" title="${esc(t.full)}"><select data-test="${t.key}">${opts}</select></td>`;
  }

  html += `<td class="meta col-obs"><textarea data-field="observatii" rows="1" placeholder="observații…">${esc(s.observatii)}</textarea></td>`;
  html += `<td class="col-data" data-role="updated">${esc(fmtDate(s.updated))}</td>`;
  html += `<td class="col-actiuni"><button class="icon-btn" type="button" data-action="delete" title="Șterge proba">Șterge</button></td>`;

  html += '</tr>';
  return html;
}

function autosize(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function autosizeAll() {
  document.querySelectorAll('#tbody textarea').forEach(autosize);
}

function updateSummary() {
  let progress = 0, done = 0, issue = 0;
  for (const s of samples) {
    const ov = overall(s);
    if (ov === 'progress') progress++;
    else if (ov === 'done') done++;
    else if (ov === 'issue') issue++;
  }
  setText('stat-total', samples.length);
  setText('stat-progress', progress);
  setText('stat-done', done);
  setText('stat-issue', issue);
}

function syncCards() {
  document.querySelectorAll('.summary .card').forEach((card) => {
    const f = card.getAttribute('data-filter');
    if (f === '') { card.classList.remove('active'); return; }
    card.classList.toggle('active', filters.status === f);
  });
}

/* Aliniază coloana „Probă” lipicioasă imediat după coloana „Foraj”. */
function syncStickyOffsets() {
  const thForaj = document.querySelector('#thead th.col-foraj');
  if (thForaj) {
    const w = thForaj.getBoundingClientRect().width;
    if (w) document.documentElement.style.setProperty('--foraj-w', w + 'px');
  }
}

function refreshForajOptions() {
  const sel = document.getElementById('filter-foraj');
  if (!sel) return;
  const current = filters.foraj;
  const set = new Set();
  for (const s of samples) {
    const f = (s.foraj || '').trim();
    if (f) set.add(f);
  }
  const list = Array.from(set).sort(natCmp);
  let html = '<option value="">Toate forajele</option>';
  for (const f of list) {
    html += `<option value="${esc(f)}"${f === current ? ' selected' : ''}>${esc(f)}</option>`;
  }
  sel.innerHTML = html;
  if (current && !set.has(current)) { filters.foraj = ''; sel.value = ''; }
  else sel.value = current;
}

/* ============================================================
   INTERACȚIUNE TABEL (delegare evenimente)
   ============================================================ */
function onTbodyChange(e) {
  const tr = e.target.closest('tr[data-id]');
  if (!tr) return;
  const s = byId(tr.getAttribute('data-id'));
  if (!s) return;

  if (e.target.matches('select[data-test]')) {
    s[e.target.getAttribute('data-test')] = e.target.value;
    stamp(s);
    save();
    render();                       // re-evaluează starea, culorile, rezumatul
  } else if (e.target.matches('input[data-field], textarea[data-field]')) {
    const field = e.target.getAttribute('data-field');
    s[field] = e.target.value;
    stamp(s);
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    save();                         // comite imediat la părăsirea câmpului
    if (field === 'foraj') refreshForajOptions();
  }
}

function onTbodyInput(e) {
  if (!e.target.matches('input[data-field], textarea[data-field]')) return;
  const tr = e.target.closest('tr[data-id]');
  if (!tr) return;
  const s = byId(tr.getAttribute('data-id'));
  if (!s) return;
  s[e.target.getAttribute('data-field')] = e.target.value;
  stamp(s);
  const cell = tr.querySelector('[data-role="updated"]');
  if (cell) cell.textContent = fmtDate(s.updated);
  if (e.target.tagName === 'TEXTAREA') autosize(e.target);
  scheduleSave();                   // fără re-render complet → păstrează focusul
}

function onTbodyClick(e) {
  const btn = e.target.closest('button[data-action="delete"]');
  if (!btn) return;
  const tr = e.target.closest('tr[data-id]');
  if (!tr) return;
  const s = byId(tr.getAttribute('data-id'));
  if (!s) return;
  const desc = [s.foraj, s.proba ? 'proba ' + s.proba : '', s.adancime ? s.adancime + ' m' : '']
    .filter(Boolean).join(', ') || 'această probă';
  confirmModal({
    title: 'Ștergere probă',
    message: `Sigur ștergi <strong>${esc(desc)}</strong>?<br>Acțiunea nu poate fi anulată.`,
    confirmText: 'Șterge',
    onConfirm: () => {
      samples = samples.filter((x) => x.id !== s.id);
      save();
      render();
      toast('Probă ștearsă.', 'ok');
    },
  });
}

function addSample() {
  const s = blankSample();
  samples.unshift(s);
  // golește filtrele ca proba nouă să fie sigur vizibilă
  filters.search = ''; filters.foraj = ''; filters.status = '';
  const se = document.getElementById('search'); if (se) se.value = '';
  const ff = document.getElementById('filter-foraj'); if (ff) ff.value = '';
  const fs = document.getElementById('filter-status'); if (fs) fs.value = '';
  save();
  render();
  const tr = document.querySelector(`#tbody tr[data-id="${s.id}"]`);
  if (tr) {
    tr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const inp = tr.querySelector('input[data-field="foraj"]');
    if (inp) inp.focus();
  }
  toast('Probă nouă adăugată.', 'ok');
}

/* ---------- Modal de confirmare ---------- */
function confirmModal({ title, message, confirmText, onConfirm }) {
  setText('modal-title', title || 'Confirmare');
  const msg = document.getElementById('modal-message');
  if (msg) msg.innerHTML = message || 'Ești sigur?';
  const ok = document.getElementById('modal-confirm');
  if (ok) ok.textContent = confirmText || 'Confirmă';
  modalCb = (typeof onConfirm === 'function') ? onConfirm : null;
  const modal = document.getElementById('modal');
  if (modal) modal.hidden = false;
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) modal.hidden = true;
  modalCb = null;
}

/* ============================================================
   CSV
   ============================================================ */
const CSV_HEADERS = ['Foraj', 'Probă', 'Adâncime (m)', 'Descriere probă',
  'Granulometrie', 'Umiditate', 'Limite Atterberg', 'ρs',
  'Edometru natural', 'Edometru inundat inițial', 'Edometru inundat 300 kPa',
  'Forfecare directă CU-nat', 'Observații laborator', 'Data actualizării'];

const CSV_FIELDS = ['foraj', 'proba', 'adancime', 'descriere',
  'granulometrie', 'umiditate', 'atterberg', 'rho_s',
  'edo_nat', 'edo_inund_init', 'edo_inund_300',
  'forfecare_cu', 'observatii', 'updated'];

const TEST_KEY_SET = new Set(TESTS.map((t) => t.key));

function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[";\n,]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function exportCSV() {
  const rows = [CSV_HEADERS.map(csvCell).join(';')];
  for (const s of samples) {
    const cells = CSV_FIELDS.map((f) => {
      if (TEST_KEY_SET.has(f)) return csvCell(STATUS_LABEL[s[f]] || STATUS_LABEL.none);
      if (f === 'updated') { const d = fmtDate(s.updated); return csvCell(d === '—' ? '' : d); }
      return csvCell(s[f]);
    });
    rows.push(cells.join(';'));
  }
  const content = '\ufeff' + rows.join('\r\n');   // BOM UTF-8 pentru Excel România
  download(content, `programare_laborator_${dateStamp()}.csv`, 'text/csv;charset=utf-8');
  toast('Export CSV generat.', 'ok');
}

/* Parser CSV robust (ghilimele, "" escapat, delimitatori și rânduri noi în câmp). */
function parseCSV(text, delim) {
  const rows = [];
  let row = [], field = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else {
      if (c === '"') inQuotes = true;
      else if (c === delim) { row.push(field); field = ''; }
      else if (c === '\n') { row.push(field); field = ''; rows.push(row); row = []; }
      else if (c === '\r') { /* ignorat; \r\n tratat prin \n */ }
      else field += c;
    }
  }
  if (field.length > 0 || row.length > 0) { row.push(field); rows.push(row); }
  while (rows.length && rows[rows.length - 1].every((c) => String(c).trim() === '')) rows.pop();
  return rows;
}

/* Normalizează un text de antet pentru potrivire (păstrează ρ, cifre, litere). */
function deaccentHeader(h) {
  return dediac(h).replace(/[^a-z0-9ρ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/* Alias-uri antet → câmp intern. Cheile sunt forme normalizate cu deaccentHeader().
   Acoperă atât antetul propriu (exportul aplicației), cât și abrevierile din
   Excel-ul sursă (GR, WM, PL, RS, ED nat, ED i0, im300, FD CU…). */
const HEADER_ALIASES = {
  // ---- meta ----
  'foraj': 'foraj', 'forajul': 'foraj', 'locatie': 'foraj', 'foraj locatie': 'foraj',
  'proba': 'proba', 'nr proba': 'proba', 'id proba': 'proba', 'numar proba': 'proba', 'proba id': 'proba',
  'adancime': 'adancime', 'adancimea': 'adancime', 'adancime m': 'adancime', 'adanc m': 'adancime', 'adancime proba': 'adancime',
  'descriere': 'descriere', 'descriere proba': 'descriere',
  'observatii': 'observatii', 'observatii laborator': 'observatii', 'obs': 'observatii',
  'data': 'updated', 'data actualizarii': 'updated', 'data actualizare': 'updated', 'actualizat': 'updated',
  // ---- încercări: denumiri lungi (export propriu) ----
  'granulometrie': 'granulometrie',
  'umiditate': 'umiditate', 'umiditate w': 'umiditate',
  'limite atterberg': 'atterberg', 'atterberg': 'atterberg',
  'ρs': 'rho_s', 'rho s': 'rho_s', 'rhos': 'rho_s',
  'densitatea particulelor solide': 'rho_s', 'densitate particule solide': 'rho_s', 'densitatea scheletului': 'rho_s',
  'edometru natural': 'edo_nat',
  'edometru inundat initial': 'edo_inund_init',
  'edometru inundat 300 kpa': 'edo_inund_300', 'edometru inundat 300': 'edo_inund_300',
  'forfecare directa cu nat': 'forfecare_cu', 'forfecare directa cu': 'forfecare_cu', 'forfecare cu': 'forfecare_cu',
  // ---- încercări: abrevieri din Excel-ul sursă (Peștera) ----
  'gr': 'granulometrie',
  'wm': 'umiditate',
  'pl': 'atterberg',
  'rs': 'rho_s',
  'ed nat': 'edo_nat',
  'ed i0': 'edo_inund_init', 'edi0': 'edo_inund_init',
  'im300': 'edo_inund_300', 'im 300': 'edo_inund_300',
  'fd cu': 'forfecare_cu',
  // (FD UU și FD CD nu au coloană în aplicație → ignorate la import)
};

function buildHeaderMap(headerRow) {
  const map = {};
  headerRow.forEach((h, idx) => {
    const field = HEADER_ALIASES[deaccentHeader(h)];
    if (field) map[idx] = field;
  });
  return map;
}

function importCSV(text) {
  const firstLine = text.split(/\r?\n/, 1)[0] || '';
  const semis = (firstLine.match(/;/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  const delim = semis >= commas ? ';' : ',';

  const rows = parseCSV(text, delim);
  if (rows.length < 1) { toast('Fișier CSV gol.', 'warn'); return; }

  const headerMap = buildHeaderMap(rows[0]);
  const fields = new Set(Object.values(headerMap));
  if (!fields.has('foraj') && !fields.has('proba')) {
    toast('Nu recunosc antetul CSV (lipsesc „Foraj” / „Probă”). Verifică prima linie.', 'warn');
    return;
  }

  const imported = [];
  for (let r = 1; r < rows.length; r++) {
    const cells = rows[r];
    if (!cells || cells.every((c) => String(c).trim() === '')) continue;
    const s = blankSample();
    for (const t of TESTS) s[t.key] = 'none';   // implicit fără încercări; se completează din CSV
    s.updated = '';
    Object.entries(headerMap).forEach(([idx, field]) => {
      const raw = cells[idx] == null ? '' : String(cells[idx]).trim();
      if (TEST_KEY_SET.has(field)) s[field] = normalizeStatus(raw);
      else s[field] = raw;
    });
    imported.push(s);
  }

  if (imported.length === 0) { toast('Niciun rând de date în CSV.', 'warn'); return; }

  confirmModal({
    title: 'Import CSV',
    message: `Se importă <strong>${imported.length}</strong> probe.<br>Datele actuale (<strong>${samples.length}</strong> probe) vor fi <strong>înlocuite</strong>.<br>Recomand un Export JSON înainte, ca backup.`,
    confirmText: 'Înlocuiește',
    onConfirm: () => {
      samples = imported.map(coerce);
      sortState = { key: null, dir: 1 };
      save();
      render();
      toast(`${samples.length} probe importate din CSV.`, 'ok');
    },
  });
}

/* ============================================================
   JSON
   ============================================================ */
function exportJSON() {
  download(JSON.stringify(samples, null, 2), `programare_laborator_${dateStamp()}.json`, 'application/json;charset=utf-8');
  toast('Backup JSON generat.', 'ok');
}

function importJSON(text) {
  let arr;
  try { arr = JSON.parse(text); }
  catch (e) { toast('Fișier JSON invalid.', 'warn'); return; }
  if (!Array.isArray(arr)) { toast('JSON-ul trebuie să fie o listă de probe.', 'warn'); return; }
  confirmModal({
    title: 'Import JSON',
    message: `Se importă <strong>${arr.length}</strong> probe.<br>Datele actuale (<strong>${samples.length}</strong> probe) vor fi <strong>înlocuite</strong>.`,
    confirmText: 'Înlocuiește',
    onConfirm: () => {
      samples = arr.map(coerce);
      sortState = { key: null, dir: 1 };
      save();
      render();
      toast(`${samples.length} probe importate din JSON.`, 'ok');
    },
  });
}

/* ---------- Resetare ---------- */
function resetApp() {
  confirmModal({
    title: 'Resetare aplicație',
    message: `Aceasta șterge toate modificările și reîncarcă programul inițial Peștera (<strong>${SEED_DATA.length}</strong> probe).<br>Recomand un Export JSON înainte, ca backup.`,
    confirmText: 'Da, resetează',
    onConfirm: () => {
      samples = SEED_DATA.map(coerce);
      sortState = { key: null, dir: 1 };
      filters.search = ''; filters.foraj = ''; filters.status = '';
      const se = document.getElementById('search'); if (se) se.value = '';
      const ff = document.getElementById('filter-foraj'); if (ff) ff.value = '';
      const fs = document.getElementById('filter-status'); if (fs) fs.value = '';
      save();
      render();
      toast('Aplicație resetată la programul Peștera.', 'ok');
    },
  });
}

/* ---------- Toast ---------- */
function toast(msg, kind) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'toast ' + (kind || '');
  el.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

/* ---------- Input-uri fișier (import) ---------- */
function wireFileInput(btnId, fileId, handler) {
  const btn = document.getElementById(btnId);
  const file = document.getElementById(fileId);
  if (!btn || !file) return;
  btn.addEventListener('click', () => file.click());
  file.addEventListener('change', () => {
    const f = file.files && file.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => { handler(String(reader.result || '')); file.value = ''; };
    reader.onerror = () => { toast('Nu am putut citi fișierul.', 'warn'); file.value = ''; };
    reader.readAsText(f, 'utf-8');
  });
}

function byClick(id, fn) {
  const el = document.getElementById(id);
  if (el) el.addEventListener('click', fn);
}

/* ============================================================
   INIȚIALIZARE
   ============================================================ */
function init() {
  load();

  // Tabel: delegare evenimente (o singură dată)
  const tbody = document.getElementById('tbody');
  if (tbody) {
    tbody.addEventListener('change', onTbodyChange);
    tbody.addEventListener('input', onTbodyInput);
    tbody.addEventListener('click', onTbodyClick);
  }

  // Acțiuni
  byClick('add-sample', addSample);
  byClick('export-csv', exportCSV);
  byClick('export-json', exportJSON);
  byClick('reset-app', resetApp);
  wireFileInput('import-csv-btn', 'import-csv-file', importCSV);
  wireFileInput('import-json-btn', 'import-json-file', importJSON);

  // Modal
  byClick('modal-cancel', closeModal);
  const modal = document.getElementById('modal');
  if (modal) modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
  byClick('modal-confirm', () => { const cb = modalCb; closeModal(); if (cb) cb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const m = document.getElementById('modal');
      if (m && !m.hidden) closeModal();
    }
  });

  // Filtre (re-randare doar a corpului → focusul rămâne în câmpuri)
  const search = document.getElementById('search');
  if (search) search.addEventListener('input', () => { filters.search = search.value; renderBody(); });
  const ff = document.getElementById('filter-foraj');
  if (ff) ff.addEventListener('change', () => { filters.foraj = ff.value; renderBody(); });
  const fs = document.getElementById('filter-status');
  if (fs) fs.addEventListener('change', () => { filters.status = fs.value; syncCards(); renderBody(); });
  byClick('clear-filters', () => {
    filters.search = ''; filters.foraj = ''; filters.status = '';
    if (search) search.value = '';
    if (ff) ff.value = '';
    if (fs) fs.value = '';
    syncCards(); renderBody();
  });

  // Carduri rezumat → filtru pe status
  document.querySelectorAll('.summary .card').forEach((card) => {
    card.addEventListener('click', () => {
      filters.status = card.getAttribute('data-filter');
      const fsSel = document.getElementById('filter-status');
      if (fsSel) fsSel.value = filters.status;
      syncCards(); renderBody();
    });
  });

  // Coloane lipicioase la redimensionare
  window.addEventListener('resize', syncStickyOffsets);

  if (!storageOK) {
    toast('Atenție: salvarea locală nu este disponibilă aici. Servește aplicația printr-un server local sau GitHub Pages (vezi README).', 'warn');
  }

  render();
}

// Script-ul are atribut „defer”, deci DOM-ul este gata la execuție.
init();
