/* Sourcing Wizard — simplified v2 (static, no build)
   - localStorage only
   - focus-safe typing (no full re-render per keystroke)
   - JSON + PDF export
*/

const LS_KEY = "sourcing_wizard_simple_v2";

const SITE_OPTIONS = ["Stockholm","London","Manchester","Berlin","USA","Other"];

const SUPPLIERS = [
  {
    "display": "123ink AB",
    "name": "123ink AB",
    "legal": "123ink AB"
  },
  {
    "display": "4 Photonics",
    "name": "4 Photonics",
    "legal": "4 Photonics"
  },
  {
    "display": "Acoutronic AB",
    "name": "Acoutronic AB",
    "legal": "Acoutronic AB"
  },
  {
    "display": "ACT Logimark Sverige AB",
    "name": "ACT Logimark Sverige AB",
    "legal": "ACT Logimark Sverige AB"
  },
  {
    "display": "AD Instruments Limited",
    "name": "AD Instruments Limited",
    "legal": "AD Instruments Limited"
  },
  {
    "display": "Addinor (PLM Group Sverige AB)",
    "name": "Addinor",
    "legal": "PLM Group Sverige AB"
  },
  {
    "display": "ADT-Link",
    "name": "ADT-Link",
    "legal": "ADT-Link"
  },
  {
    "display": "Aero Materiel AB",
    "name": "Aero Materiel AB",
    "legal": "Aero Materiel AB"
  },
  {
    "display": "Ahlsell Sverige AB",
    "name": "Ahlsell Sverige AB",
    "legal": "Ahlsell Sverige AB"
  },
  {
    "display": "AJ Produkter AB",
    "name": "AJ Produkter AB",
    "legal": "AJ Produkter AB"
  },
  {
    "display": "Ajile Light Industries",
    "name": "Ajile Light Industries",
    "legal": "Ajile Light Industries"
  },
  {
    "display": "Akriform Plast AB",
    "name": "Akriform Plast AB",
    "legal": "Akriform Plast AB"
  },
  {
    "display": "Aktiebolaget Stans-Service",
    "name": "Aktiebolaget Stans-Service",
    "legal": "Aktiebolaget Stans-Service"
  },
  {
    "display": "Aluscreen Produktion AB",
    "name": "Aluscreen Produktion AB",
    "legal": "Aluscreen Produktion AB"
  },
  {
    "display": "Amazon AB",
    "name": "Amazon AB",
    "legal": "Amazon AB"
  },
  {
    "display": "Aratron AB",
    "name": "Aratron AB",
    "legal": "Aratron AB"
  },
  {
    "display": "ARROW ELECTRONICS INC",
    "name": "ARROW ELECTRONICS INC",
    "legal": "ARROW ELECTRONICS INC"
  },
  {
    "display": "ATC Tape Coverting AB",
    "name": "ATC Tape Coverting AB",
    "legal": "ATC Tape Coverting AB"
  },
  {
    "display": "Audinate Group Limited",
    "name": "Audinate Group Limited",
    "legal": "Audinate Group Limited"
  },
  {
    "display": "Avnet Nortec AB",
    "name": "Avnet Nortec AB",
    "legal": "Avnet Nortec AB"
  },
  {
    "display": "B&H Foto & Electronics Corp",
    "name": "B&H Foto & Electronics Corp",
    "legal": "B&H Foto & Electronics Corp"
  },
  {
    "display": "Barco NV",
    "name": "Barco NV",
    "legal": "Barco NV"
  },
  {
    "display": "Batteriexperten",
    "name": "Batteriexperten",
    "legal": "Batteriexperten"
  },
  {
    "display": "Bauhaus AB",
    "name": "Bauhaus AB",
    "legal": "Bauhaus AB"
  },
  {
    "display": "Beslagsmix i Jönköping AB",
    "name": "Beslagsmix i Jönköping AB",
    "legal": "Beslagsmix i Jönköping AB"
  },
  {
    "display": "Biltema AB",
    "name": "Biltema AB",
    "legal": "Biltema AB"
  },
  {
    "display": "BioPixS",
    "name": "BioPixS",
    "legal": "BioPixS"
  },
  {
    "display": "Bisafe Märkning & Industrisäkerhet AB",
    "name": "Bisafe Märkning & Industrisäkerhet AB",
    "legal": "Bisafe Märkning & Industrisäkerhet AB"
  },
  {
    "display": "Bokus AB",
    "name": "Bokus AB",
    "legal": "Bokus AB"
  },
  {
    "display": "Bolder Vision Optik, Inc",
    "name": "Bolder Vision Optik, Inc",
    "legal": "Bolder Vision Optik, Inc"
  },
  {
    "display": "Bune Tapetserare AB",
    "name": "Bune Tapetserare AB",
    "legal": "Bune Tapetserare AB"
  },
  {
    "display": "C.N. Rood BV",
    "name": "C.N. Rood BV",
    "legal": "C.N. Rood BV"
  },
  {
    "display": "Cabseal Sweden A",
    "name": "Cabseal Sweden A",
    "legal": "Cabseal Sweden A"
  },
  {
    "display": "CAHBO PRODUKTER AB",
    "name": "CAHBO PRODUKTER AB",
    "legal": "CAHBO PRODUKTER AB"
  },
  {
    "display": "Calib.io ApS",
    "name": "Calib.io ApS",
    "legal": "Calib.io ApS"
  },
  {
    "display": "CDON AB",
    "name": "CDON AB",
    "legal": "CDON AB"
  },
  {
    "display": "Ceka Metall AB",
    "name": "Ceka Metall AB",
    "legal": "Ceka Metall AB"
  },
  {
    "display": "Chengdu JRT Meter Technology Co., Ltd",
    "name": "Chengdu JRT Meter Technology Co., Ltd",
    "legal": "Chengdu JRT Meter Technology Co., Ltd"
  },
  {
    "display": "Clas Ohlson",
    "name": "Clas Ohlson",
    "legal": "Clas Ohlson"
  },
  {
    "display": "Cleanroom World, Inc.",
    "name": "Cleanroom World, Inc.",
    "legal": "Cleanroom World, Inc."
  },
  {
    "display": "Colly Company AB",
    "name": "Colly Company AB",
    "legal": "Colly Company AB"
  },
  {
    "display": "Combi-Lack AB",
    "name": "Combi-Lack AB",
    "legal": "Combi-Lack AB"
  },
  {
    "display": "ComputerSalg A/S",
    "name": "ComputerSalg A/S",
    "legal": "ComputerSalg A/S"
  },
  {
    "display": "Conrad Electronic SE",
    "name": "Conrad Electronic SE",
    "legal": "Conrad Electronic SE"
  },
  {
    "display": "Cowab AB",
    "name": "Cowab AB",
    "legal": "Cowab AB"
  },
  {
    "display": "CRC Industries Sweden AB",
    "name": "CRC Industries Sweden AB",
    "legal": "CRC Industries Sweden AB"
  },
  {
    "display": "Crystalfontz America, Inc.",
    "name": "Crystalfontz America, Inc.",
    "legal": "Crystalfontz America, Inc."
  },
  {
    "display": "Dake Precision Technology (Shenzhen) Co., Ltd",
    "name": "Dake Precision Technology (Shenzhen) Co., Ltd",
    "legal": "Dake Precision Technology (Shenzhen) Co., Ltd"
  },
  {
    "display": "Dekalbolaget i Sala AB",
    "name": "Dekalbolaget i Sala AB",
    "legal": "Dekalbolaget i Sala AB"
  },
  {
    "display": "Digi-key Electronics",
    "name": "Digi-key Electronics",
    "legal": "Digi-key Electronics"
  },
  {
    "display": "Direktronik AB",
    "name": "Direktronik AB",
    "legal": "Direktronik AB"
  },
  {
    "display": "DocCheck Shop GmbH",
    "name": "DocCheck Shop GmbH",
    "legal": "DocCheck Shop GmbH"
  },
  {
    "display": "Dustin Sverige AB",
    "name": "Dustin Sverige AB",
    "legal": "Dustin Sverige AB"
  },
  {
    "display": "Edmund Optics Ltd",
    "name": "Edmund Optics Ltd",
    "legal": "Edmund Optics Ltd"
  },
  {
    "display": "Edquist lackering  AB",
    "name": "Edquist lackering  AB",
    "legal": "Edquist lackering  AB"
  },
  {
    "display": "Elektronik Teknik Mekanik 4U Sverige AB",
    "name": "Elektronik Teknik Mekanik 4U Sverige AB",
    "legal": "Elektronik Teknik Mekanik 4U Sverige AB"
  },
  {
    "display": "ELESA S.p.A.",
    "name": "ELESA S.p.A.",
    "legal": "ELESA S.p.A."
  },
  {
    "display": "Eleshop.EU",
    "name": "Eleshop.EU",
    "legal": "Eleshop.EU"
  },
  {
    "display": "Elfa Distrelec AB",
    "name": "Elfa Distrelec AB",
    "legal": "Elfa Distrelec AB"
  },
  {
    "display": "Elgiganten AB",
    "name": "Elgiganten AB",
    "legal": "Elgiganten AB"
  },
  {
    "display": "Elma Instruments AB",
    "name": "Elma Instruments AB",
    "legal": "Elma Instruments AB"
  },
  {
    "display": "ESD Center AB",
    "name": "ESD Center AB",
    "legal": "ESD Center AB"
  },
  {
    "display": "EXPAFOL, SLU",
    "name": "EXPAFOL, SLU",
    "legal": "EXPAFOL, SLU"
  },
  {
    "display": "Farnell Components AB",
    "name": "Farnell Components AB",
    "legal": "Farnell Components AB"
  },
  {
    "display": "Fauna i Rättvik AB",
    "name": "Fauna i Rättvik AB",
    "legal": "Fauna i Rättvik AB"
  },
  {
    "display": "Filmeko AB",
    "name": "Filmeko AB",
    "legal": "Filmeko AB"
  },
  {
    "display": "Frikab Produktion AB",
    "name": "Frikab Produktion AB",
    "legal": "Frikab Produktion AB"
  },
  {
    "display": "Fromm Sverige AB",
    "name": "Fromm Sverige AB",
    "legal": "Fromm Sverige AB"
  },
  {
    "display": "Gerdmans inredningar AB",
    "name": "Gerdmans inredningar AB",
    "legal": "Gerdmans inredningar AB"
  },
  {
    "display": "Germa AB",
    "name": "Germa AB",
    "legal": "Germa AB"
  },
  {
    "display": "Gnosjö Technical group Sweden AB",
    "name": "Gnosjö Technical group Sweden AB",
    "legal": "Gnosjö Technical group Sweden AB"
  },
  {
    "display": "Gop Sverige AB",
    "name": "Gop Sverige AB",
    "legal": "Gop Sverige AB"
  },
  {
    "display": "GPV",
    "name": "GPV",
    "legal": "GPV"
  },
  {
    "display": "Harmonic Drive SE",
    "name": "Harmonic Drive SE",
    "legal": "Harmonic Drive SE"
  },
  {
    "display": "Hornbach Byggmarknad AB",
    "name": "Hornbach Byggmarknad AB",
    "legal": "Hornbach Byggmarknad AB"
  },
  {
    "display": "HP-Etch AB",
    "name": "HP-Etch AB",
    "legal": "HP-Etch AB"
  },
  {
    "display": "Icronshop (Industrial It Systems Ltd)",
    "name": "Icronshop",
    "legal": "Industrial It Systems Ltd"
  },
  {
    "display": "igus GmbH",
    "name": "igus GmbH",
    "legal": "igus GmbH"
  },
  {
    "display": "Indie Semiconductor FFO GmbH",
    "name": "Indie Semiconductor FFO GmbH",
    "legal": "Indie Semiconductor FFO GmbH"
  },
  {
    "display": "INET AB",
    "name": "INET AB",
    "legal": "INET AB"
  },
  {
    "display": "INF Company AB",
    "name": "INF Company AB",
    "legal": "INF Company AB"
  },
  {
    "display": "Intersonic AB",
    "name": "Intersonic AB",
    "legal": "Intersonic AB"
  },
  {
    "display": "JOR AB",
    "name": "JOR AB",
    "legal": "JOR AB"
  },
  {
    "display": "Jula AB",
    "name": "Jula AB",
    "legal": "Jula AB"
  },
  {
    "display": "Kapellexperten AB",
    "name": "Kapellexperten AB",
    "legal": "Kapellexperten AB"
  },
  {
    "display": "KEliten IT-Partner AB",
    "name": "KEliten IT-Partner AB",
    "legal": "KEliten IT-Partner AB"
  },
  {
    "display": "Kjell & Company AB",
    "name": "Kjell & Company AB",
    "legal": "Kjell & Company AB"
  },
  {
    "display": "Kontaktpressning AB",
    "name": "Kontaktpressning AB",
    "legal": "Kontaktpressning AB"
  },
  {
    "display": "Kontorsgiganten AB",
    "name": "Kontorsgiganten AB",
    "legal": "Kontorsgiganten AB"
  },
  {
    "display": "Kontron Europe GmbH",
    "name": "Kontron Europe GmbH",
    "legal": "Kontron Europe GmbH"
  },
  {
    "display": "L-System AB",
    "name": "L-System AB",
    "legal": "L-System AB"
  },
  {
    "display": "Lampbolaget AB",
    "name": "Lampbolaget AB",
    "legal": "Lampbolaget AB"
  },
  {
    "display": "Lesjöfors Stock Spring AB",
    "name": "Lesjöfors Stock Spring AB",
    "legal": "Lesjöfors Stock Spring AB"
  },
  {
    "display": "LINAK SCANDINAVIA AB",
    "name": "LINAK SCANDINAVIA AB",
    "legal": "LINAK SCANDINAVIA AB"
  },
  {
    "display": "Medimex Produkter AB",
    "name": "Medimex Produkter AB",
    "legal": "Medimex Produkter AB"
  },
  {
    "display": "Meerstetter Engineering GmbH",
    "name": "Meerstetter Engineering GmbH",
    "legal": "Meerstetter Engineering GmbH"
  },
  {
    "display": "MICRO COMPUTER (HK) TECH LIMITED",
    "name": "MICRO COMPUTER (HK) TECH LIMITED",
    "legal": "MICRO COMPUTER (HK) TECH LIMITED"
  },
  {
    "display": "Milmedtek AB",
    "name": "Milmedtek AB",
    "legal": "Milmedtek AB"
  },
  {
    "display": "Misumi Europa GmbH",
    "name": "Misumi Europa GmbH",
    "legal": "Misumi Europa GmbH"
  },
  {
    "display": "Mouser Electronics",
    "name": "Mouser Electronics",
    "legal": "Mouser Electronics"
  },
  {
    "display": "NCAB Group Sweden AB",
    "name": "NCAB Group Sweden AB",
    "legal": "NCAB Group Sweden AB"
  },
  {
    "display": "Neko Health AB",
    "name": "Neko Health AB",
    "legal": "Neko Health AB"
  },
  {
    "display": "Nolato Aktiebolag",
    "name": "Nolato Aktiebolag",
    "legal": "Nolato Aktiebolag"
  },
  {
    "display": "Nomo Kullager AB",
    "name": "Nomo Kullager AB",
    "legal": "Nomo Kullager AB"
  },
  {
    "display": "Norcare Living Quality AB",
    "name": "Norcare Living Quality AB",
    "legal": "Norcare Living Quality AB"
  },
  {
    "display": "Nordbergs Tekniska AB",
    "name": "Nordbergs Tekniska AB",
    "legal": "Nordbergs Tekniska AB"
  },
  {
    "display": "norelem Normelemente GmbH & Co. KG",
    "name": "norelem Normelemente GmbH & Co. KG",
    "legal": "norelem Normelemente GmbH & Co. KG"
  },
  {
    "display": "Norrpack AB",
    "name": "Norrpack AB",
    "legal": "Norrpack AB"
  },
  {
    "display": "NOTE Norrtelje AB",
    "name": "NOTE Norrtelje AB",
    "legal": "NOTE Norrtelje AB"
  },
  {
    "display": "OEM Automatic AB",
    "name": "OEM Automatic AB",
    "legal": "OEM Automatic AB"
  },
  {
    "display": "Offi AB",
    "name": "Offi AB",
    "legal": "Offi AB"
  },
  {
    "display": "P.S.S. AB",
    "name": "P.S.S. AB",
    "legal": "P.S.S. AB"
  },
  {
    "display": "Packoplock AB",
    "name": "Packoplock AB",
    "legal": "Packoplock AB"
  },
  {
    "display": "PacsOn Mälardalen AB",
    "name": "PacsOn Mälardalen AB",
    "legal": "PacsOn Mälardalen AB"
  },
  {
    "display": "ParmaB Sverige AB (Butikskassa AB)",
    "name": "ParmaB Sverige AB",
    "legal": "Butikskassa AB"
  },
  {
    "display": "PCBway",
    "name": "PCBway",
    "legal": "PCBway"
  },
  {
    "display": "Pentronic AB",
    "name": "Pentronic AB",
    "legal": "Pentronic AB"
  },
  {
    "display": "Personal MedSystems GmbH (Cardiosecur)",
    "name": "Personal MedSystems GmbH",
    "legal": "Cardiosecur"
  },
  {
    "display": "Plåt & Mekano Romator AB",
    "name": "Plåt & Mekano Romator AB",
    "legal": "Plåt & Mekano Romator AB"
  },
  {
    "display": "Plåtprecision i Älvsjö AB",
    "name": "Plåtprecision i Älvsjö AB",
    "legal": "Plåtprecision i Älvsjö AB"
  },
  {
    "display": "Print on Demand Stockholm",
    "name": "Print on Demand Stockholm",
    "legal": "Print on Demand Stockholm"
  },
  {
    "display": "Proffsmagasinet Svenska AB",
    "name": "Proffsmagasinet Svenska AB",
    "legal": "Proffsmagasinet Svenska AB"
  },
  {
    "display": "Profil & Souvenir i Sverige AB",
    "name": "Profil & Souvenir i Sverige AB",
    "legal": "Profil & Souvenir i Sverige AB"
  },
  {
    "display": "Proshop A/S",
    "name": "Proshop A/S",
    "legal": "Proshop A/S"
  },
  {
    "display": "Prototal AB",
    "name": "Prototal AB",
    "legal": "Prototal AB"
  },
  {
    "display": "Ravema AB (Hoffmann Group)",
    "name": "Ravema AB",
    "legal": "Hoffmann Group"
  },
  {
    "display": "REO AG",
    "name": "REO AG",
    "legal": "REO AG"
  },
  {
    "display": "RICOH IT PARTNER",
    "name": "RICOH IT PARTNER",
    "legal": "RICOH IT PARTNER"
  },
  {
    "display": "Rollco AB",
    "name": "Rollco AB",
    "legal": "Rollco AB"
  },
  {
    "display": "RS Component AB",
    "name": "RS Component AB",
    "legal": "RS Component AB"
  },
  {
    "display": "S.L. International AB",
    "name": "S.L. International AB",
    "legal": "S.L. International AB"
  },
  {
    "display": "Sager Electronics",
    "name": "Sager Electronics",
    "legal": "Sager Electronics"
  },
  {
    "display": "Scandinavian Photo AB",
    "name": "Scandinavian Photo AB",
    "legal": "Scandinavian Photo AB"
  },
  {
    "display": "Screws and more",
    "name": "Screws and more",
    "legal": "Screws and more"
  },
  {
    "display": "Shenzhen Jialichuang Electronic",
    "name": "Shenzhen Jialichuang Electronic",
    "legal": "Shenzhen Jialichuang Electronic"
  },
  {
    "display": "Shenzhen Sinhoo Science Technology Development Co., Ltd.",
    "name": "Shenzhen Sinhoo Science Technology Development Co., Ltd.",
    "legal": "Shenzhen Sinhoo Science Technology Development Co., Ltd."
  },
  {
    "display": "SICK AB",
    "name": "SICK AB",
    "legal": "SICK AB"
  },
  {
    "display": "Sifvert Skruv AB",
    "name": "Sifvert Skruv AB",
    "legal": "Sifvert Skruv AB"
  },
  {
    "display": "Silicon Highway (Ireland) Ltd",
    "name": "Silicon Highway (Ireland) Ltd",
    "legal": "Silicon Highway (Ireland) Ltd"
  },
  {
    "display": "SKF Sverige AB (varumärke kullager.se)",
    "name": "SKF Sverige AB",
    "legal": "varumärke kullager.se"
  },
  {
    "display": "Sollentuna Emballagehantering AB",
    "name": "Sollentuna Emballagehantering AB",
    "legal": "Sollentuna Emballagehantering AB"
  },
  {
    "display": "Sono Sverige AB",
    "name": "Sono Sverige AB",
    "legal": "Sono Sverige AB"
  },
  {
    "display": "Special-Elektronik i Karlstad AB",
    "name": "Special-Elektronik i Karlstad AB",
    "legal": "Special-Elektronik i Karlstad AB"
  },
  {
    "display": "Spraycan Sweden AB",
    "name": "Spraycan Sweden AB",
    "legal": "Spraycan Sweden AB"
  },
  {
    "display": "Stegia AB",
    "name": "Stegia AB",
    "legal": "Stegia AB"
  },
  {
    "display": "Stemmer Imaging AB",
    "name": "Stemmer Imaging AB",
    "legal": "Stemmer Imaging AB"
  },
  {
    "display": "Stockholms Vattenskärning AB",
    "name": "Stockholms Vattenskärning AB",
    "legal": "Stockholms Vattenskärning AB"
  },
  {
    "display": "Svenska skyltcentralen AB",
    "name": "Svenska skyltcentralen AB",
    "legal": "Svenska skyltcentralen AB"
  },
  {
    "display": "Swelex AB",
    "name": "Swelex AB",
    "legal": "Swelex AB"
  },
  {
    "display": "Sweoffice AB",
    "name": "Sweoffice AB",
    "legal": "Sweoffice AB"
  },
  {
    "display": "Tag-Connect, LLC",
    "name": "Tag-Connect, LLC",
    "legal": "Tag-Connect, LLC"
  },
  {
    "display": "TectoPower AB",
    "name": "TectoPower AB",
    "legal": "TectoPower AB"
  },
  {
    "display": "Tektronix, Inc.",
    "name": "Tektronix, Inc.",
    "legal": "Tektronix, Inc."
  },
  {
    "display": "Telac Elektronik AB",
    "name": "Telac Elektronik AB",
    "legal": "Telac Elektronik AB"
  },
  {
    "display": "Termisk Systemteknik i Sverige AB",
    "name": "Termisk Systemteknik i Sverige AB",
    "legal": "Termisk Systemteknik i Sverige AB"
  },
  {
    "display": "Tesika Teknik AB",
    "name": "Tesika Teknik AB",
    "legal": "Tesika Teknik AB"
  },
  {
    "display": "Thorlabs Sweden AB",
    "name": "Thorlabs Sweden AB",
    "legal": "Thorlabs Sweden AB"
  },
  {
    "display": "Tillquist Group AB",
    "name": "Tillquist Group AB",
    "legal": "Tillquist Group AB"
  },
  {
    "display": "TME",
    "name": "TME",
    "legal": "TME"
  },
  {
    "display": "TRADEINN RETAIL SERVICES, S.L",
    "name": "TRADEINN RETAIL SERVICES, S.L",
    "legal": "TRADEINN RETAIL SERVICES, S.L"
  },
  {
    "display": "TTI, Inc",
    "name": "TTI, Inc",
    "legal": "TTI, Inc"
  },
  {
    "display": "Uncoded",
    "name": "Uncoded",
    "legal": "Uncoded"
  },
  {
    "display": "Velmex, Inc",
    "name": "Velmex, Inc",
    "legal": "Velmex, Inc"
  },
  {
    "display": "Verktygsproffsen AB",
    "name": "Verktygsproffsen AB",
    "legal": "Verktygsproffsen AB"
  },
  {
    "display": "Vetek Weighing AB",
    "name": "Vetek Weighing AB",
    "legal": "Vetek Weighing AB"
  },
  {
    "display": "Vevor Inc",
    "name": "Vevor Inc",
    "legal": "Vevor Inc"
  },
  {
    "display": "Vårdväskan AB",
    "name": "Vårdväskan AB",
    "legal": "Vårdväskan AB"
  },
  {
    "display": "Weatherall Equipment & Instrument Ltd",
    "name": "Weatherall Equipment & Instrument Ltd",
    "legal": "Weatherall Equipment & Instrument Ltd"
  },
  {
    "display": "Wernedal & Co AB",
    "name": "Wernedal & Co AB",
    "legal": "Wernedal & Co AB"
  },
  {
    "display": "Wiberger (Eugen Wiberger AB)",
    "name": "Wiberger",
    "legal": "Eugen Wiberger AB"
  },
  {
    "display": "Witre AB",
    "name": "Witre AB",
    "legal": "Witre AB"
  },
  {
    "display": "XIMEA GmbH",
    "name": "XIMEA GmbH",
    "legal": "XIMEA GmbH"
  },
  {
    "display": "Xometry Europe",
    "name": "Xometry Europe",
    "legal": "Xometry Europe"
  }
];

const STEPS = [
  "start",
  "supplier",
  "approved",
  "risk",
  "diligence",
  "qaPlan",
  "buy",
  "receive",
  "monitor",
  "fix",
  "summary",
];

const META = {
  start:     { title: "1) Start: what do you need?", sop: "SOP-19 §5.1", sys: "🗂️ eQMS" },
  supplier:  { title: "2) Supplier basics",          sop: "SOP-19 §5.1", sys: "🗂️ eQMS / 💳 ERP" },
  approved:  { title: "3) Supplier approved in MES?", sop:"SOP-19 §5.1", sys: "🏭 MES" },
  risk:      { title: "4) Quick risk check",         sop: "SOP-19 §5.2.1", sys: "🗂️ eQMS" },
  diligence: { title: "5) Due diligence (what to collect)", sop: "SOP-19 §5.2.2–§5.2.3", sys: "🗂️ eQMS" },
  qaPlan:    { title: "6) QA planning",              sop: "SOP-19 §5.3", sys: "🗂️ eQMS" },
  buy:       { title: "7) Buy / Create PO (ERP)",     sop: "SOP-19 §6", sys: "💳 ERP" },
  receive:   { title: "8) Receiving inspection level", sop:"SOP-19 §6", sys: "🏭 MES" },
  monitor:   { title: "9) Monitoring plan",           sop: "SOP-19 §5.4", sys: "🗂️ eQMS" },
  fix:       { title: "10) Fix issues",               sop: "SOP-19 §7", sys: "🗂️ eQMS" },
  summary:   { title: "Summary & record export",      sop: "SOP-19 §8", sys: "🗂️ eQMS" },
};

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
function nowStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}_${pad(d.getHours())}${pad(d.getMinutes())}`;
}
function newCaseId() {
  return `CASE-${Math.random().toString(16).slice(2, 8).toUpperCase()}`;
}

function defaultState() {
  return {
    meta: {
      caseId: newCaseId(),
      created: todayISO(),
      owner: "",
      siteChoice: "",
      siteOther: "",
    },
    start: {
      need: "",
      type: "",          // Part / Service
      isChange: "",      // New / Change
      neededBy: "",
      specRef: "",
      patientContact: "No",
      safetyCritical: "No",
    },
    supplier: {
      mode: "list",      // list | new
      listValue: "",
      name: "",
      legalEntity: "",
      manufacturingSite: "",
      contactName: "",
      contactEmail: "",
      notes: "",
    },
    approved: {
      inMes: "",         // Yes / No / Unsure
    },
    risk: {
      // Low / Medium / High
      criteria: {
        supplier: "",
        performance: "",
        singleSource: "",
        quality: "",
        delivery: "",
        safety: "",
      },
      rationale: "",
      category: "",      // Critical / Standard
    },
    diligence: {
      checklist: {
        certsOrQms: false,
        capability: false,
        sampleOrTrial: false,
        audit: false,
        qualityAgreement: false,
        contract: false,
      },
      risksMitigations: "",
      conclusion: "",
    },
    qaPlan: {
      futureRequired: "",   // Yes / No / Unsure
      notes: "",
    },
    buy: {
      erpSupplierId: "",
      partOrServiceCode: "",
      revision: "",
      specOnPO: "",
      shipToChoice: "",
      shipToOther: "",
      poNumber: "",
      dqc: {
        legalEntityOk: false,
        siteOk: false,
        scopeOk: false,
        revisionOk: false,
        qaClausesOk: false,
      },
    },
    receive: {
      inspectionLevel: "",
      notes: "",
    },
    monitor: {
      cadence: "",
      track: {
        delivery: false,
        defects: false,
        responsiveness: false,
        changes: false,
        documentation: false,
        leadTime: false,
        cost: false,
        auditFindings: false,
      },
      notes: "",
    },
    fix: {
      severity: "None",  // None / Minor / Major
      containment: "",
      actions: "",
      capa: "No",
      capaRef: "",
      reeval: "No",
      reevalReason: "",
      outcome: "",
    },
  };
}

let state = load();
let step = "start";

const el = {
  stepList: document.getElementById("stepList"),
  stepContent: document.getElementById("stepContent"),
  missingBox: document.getElementById("missingBox"),
  progressBar: document.getElementById("progressBar"),
  progressText: document.getElementById("progressText"),
  contextChips: document.getElementById("contextChips"),
  btnBack: document.getElementById("btnBack"),
  btnNext: document.getElementById("btnNext"),
  btnNewCase: document.getElementById("btnNewCase"),
  btnCopyJson: document.getElementById("btnCopyJson"),
};

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed?.meta?.caseId) return defaultState();
    return parsed;
  } catch {
    return defaultState();
  }
}
function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
}

/* ---------- Helpers ---------- */
function escapeHtml(s) {
  return String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
}
function escapeAttr(s) { return escapeHtml(s).replaceAll("'","&#39;"); }
function chip(text, klass="") { return `<span class="chip ${klass}">${escapeHtml(text)}</span>`; }

function section(title, subtitle, chipsHtml, bodyHtml) {
  return `
    <div class="section">
      <div class="section__head">
        <div>
          <div class="section__title">${escapeHtml(title)}</div>
          <div class="section__sub">${subtitle}</div>
        </div>
        <div class="chips">${chipsHtml}</div>
      </div>
      <div class="section__body">${bodyHtml}</div>
    </div>
  `;
}

function field(label, required, innerHtml, help="") {
  return `
    <div>
      <div class="labelRow">
        <div class="label">${escapeHtml(label)}</div>
        ${required ? `<span class="required">Required</span>` : ``}
      </div>
      ${help ? `<div class="help">${escapeHtml(help)}</div>` : ``}
      <div style="margin-top:8px;">${innerHtml}</div>
    </div>
  `;
}

function inputText(path, value, type="text", placeholder="") {
  return `<input type="${type}" data-path="${path}" value="${escapeAttr(value || "")}" placeholder="${escapeAttr(placeholder)}" />`;
}
function textarea(path, value, placeholder="") {
  return `<textarea data-path="${path}" placeholder="${escapeAttr(placeholder)}">${escapeHtml(value || "")}</textarea>`;
}
function select(path, value, options) {
  const opts = ['<option value="">Select…</option>']
    .concat(options.map(o => `<option value="${escapeAttr(o)}" ${o===value ? "selected" : ""}>${escapeHtml(o)}</option>`))
    .join("");
  return `<select data-path="${path}">${opts}</select>`;
}
function radioGroup(path, value, options, descMap={}) {
  return options.map(opt => `
    <label class="choice">
      <input type="radio" name="${escapeAttr(path)}" data-path="${escapeAttr(path)}" value="${escapeAttr(opt)}" ${opt===value ? "checked" : ""} />
      <div>
        <div class="choice__t">${escapeHtml(opt)}</div>
        ${descMap[opt] ? `<div class="choice__d">${escapeHtml(descMap[opt])}</div>` : ``}
      </div>
    </label>
  `).join("");
}
function checkbox(path, checked, title, desc="") {
  return `
    <label class="choice">
      <input type="checkbox" data-path="${escapeAttr(path)}" ${checked ? "checked" : ""} />
      <div>
        <div class="choice__t">${escapeHtml(title)}</div>
        ${desc ? `<div class="choice__d">${escapeHtml(desc)}</div>` : ``}
      </div>
    </label>
  `;
}

function resolvedSite(choice, other) {
  if (choice === "Other") return (other || "").trim();
  return choice || "";
}

/* ---------- Risk category logic (per SOP-19 / eQMS definition) ----------
   Critical supplier when:
   - Any single criterion rated High, OR
   - Three or more criteria rated Medium or higher
*/
function computeCriticality() {
  const c = state.risk.criteria;
  const vals = Object.values(c).map(v => v === "High" ? 3 : v === "Medium" ? 2 : v === "Low" ? 1 : 0);
  const anyHigh = vals.some(v => v === 3);
  const medOrHighCount = vals.filter(v => v >= 2).length;
  return (anyHigh || medOrHighCount >= 3) ? "Critical" : "Standard";
}

function recomputeDerived() {
  state.risk.category = computeCriticality();
}

/* ---------- Validation ---------- */
function validate(k) {
  const missing = [];
  const req = (cond, label) => { if (!cond) missing.push(label); };

  if (k === "start") {
    req(state.meta.owner.trim(), "Owner name");
    req(!!state.meta.siteChoice, "Site");
    if (state.meta.siteChoice === "Other") req(state.meta.siteOther.trim(), "Site (Other)");
    req(state.start.need.trim(), "What you need");
    req(!!state.start.type, "Part or service");
    req(!!state.start.isChange, "New or change");
    req(!!state.start.neededBy, "Needed-by date");
    req(state.start.specRef.trim(), "Spec / requirement reference");
    req(!!state.start.patientContact, "Patient contact");
    req(!!state.start.safetyCritical, "Safety critical");
  }

  if (k === "supplier") {
    if (state.supplier.mode === "list") {
      req(state.supplier.listValue.trim(), "Supplier selection");
    } else {
      req(state.supplier.name.trim(), "Supplier name");
      req(state.supplier.legalEntity.trim(), "Legal entity");
    }
    // Always require these basics
    req(state.supplier.manufacturingSite.trim(), "Manufacturing site");
    req(state.supplier.contactName.trim(), "Contact name");
    req(state.supplier.contactEmail.trim(), "Contact email");
  }

  if (k === "approved") {
    req(!!state.approved.inMes, "Is the supplier already approved in MES?");
  }

  if (k === "risk") {
    const c = state.risk.criteria;
    req(!!c.supplier, "Supplier: criticality");
    req(!!c.performance, "Performance");
    req(!!c.singleSource, "Single source");
    req(!!c.quality, "Quality");
    req(!!c.delivery, "Delivery");
    req(!!c.safety, "Safety");
    req(state.risk.rationale.trim(), "Risk rationale");
  }

  if (k === "diligence") {
    // Only one box required to proceed
    req(Object.values(state.diligence.checklist).some(Boolean), "Select at least one due diligence item");
    // free responses NOT required per request
  }

  if (k === "qaPlan") {
    // Not a gate; nothing required
  }

  if (k === "buy") {
    // Not a gate; nothing required
    // If Ship-to selected Other, require text only if they fill choice=Other and want it captured
    if (state.buy.shipToChoice === "Other") req(state.buy.shipToOther.trim(), "Ship-to (Other)");
  }

  if (k === "receive") {
    // Not a gate; nothing required
  }

  if (k === "monitor") {
    // Not a gate; nothing required
  }

  if (k === "fix") {
    // Keep simple: if severity None, nothing required
    if (state.fix.severity !== "None") {
      req(state.fix.containment.trim(), "Containment");
      req(state.fix.actions.trim(), "Corrective actions");
      if (state.fix.capa === "Yes") req(state.fix.capaRef.trim(), "CAPA reference");
      if (state.fix.reeval === "Yes") req(state.fix.reevalReason.trim(), "Re-evaluation reason");
      req(!!state.fix.outcome, "Outcome");
    }
  }

  return missing;
}

/* ---------- PDF (text-only) ---------- */
function pdfEscape(s) {
  return String(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function wrapLines(text, maxChars) {
  const out = [];
  const paragraphs = String(text || "").split(/\r?\n/);
  for (const p of paragraphs) {
    const words = p.split(/\s+/).filter(Boolean);
    if (words.length === 0) { out.push(""); continue; }
    let line = "";
    for (const w of words) {
      const next = line ? line + " " + w : w;
      if (next.length > maxChars) {
        if (line) out.push(line);
        line = w;
      } else line = next;
    }
    if (line) out.push(line);
  }
  return out;
}
function buildPdfFromLines(pagesLines) {
  const enc = new TextEncoder();
  const parts = [];
  const offsets = [0];
  const xref = [0];

  function push(str) {
    const bytes = enc.encode(str);
    parts.push(bytes);
    offsets.push(offsets[offsets.length - 1] + bytes.length);
  }
  function emitObj(id, body) {
    xref[id] = offsets[offsets.length - 1];
    push(`${id} 0 obj\n${body}\nendobj\n`);
  }

  const nPages = pagesLines.length;
  const fontObjId = 3;
  const firstPageObjId = 4;

  const pageObjIds = [];
  const contentObjIds = [];
  let objId = firstPageObjId;
  for (let i = 0; i < nPages; i++) { pageObjIds.push(objId++); contentObjIds.push(objId++); }

  const pageContents = pagesLines.map(lines => {
    const fontSize = 10;
    const leading = 12;
    const startX = 50;
    const startY = 800;
    let stream = "BT\n";
    stream += `/F1 ${fontSize} Tf\n`;
    stream += `${leading} TL\n`;
    stream += `${startX} ${startY} Td\n`;
    for (const line of lines) stream += `(${pdfEscape(line)}) Tj\nT*\n`;
    stream += "ET\n";
    return stream;
  });

  push("%PDF-1.4\n%\u00E2\u00E3\u00CF\u00D3\n");
  emitObj(1, `<< /Type /Catalog /Pages 2 0 R >>`);
  const kids = pageObjIds.map(id => `${id} 0 R`).join(" ");
  emitObj(2, `<< /Type /Pages /Kids [ ${kids} ] /Count ${nPages} >>`);
  emitObj(3, `<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>`);

  for (let i = 0; i < nPages; i++) {
    const pageId = pageObjIds[i];
    const contentId = contentObjIds[i];
    const stream = pageContents[i];
    const len = enc.encode(stream).length;
    emitObj(contentId, `<< /Length ${len} >>\nstream\n${stream}endstream`);
    emitObj(pageId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontObjId} 0 R >> >> /Contents ${contentId} 0 R >>`);
  }

  const xrefStart = offsets[offsets.length - 1];
  push("xref\n");
  const size = Math.max(...Object.keys(xref).map(Number)) + 1;
  push(`0 ${size}\n`);
  push("0000000000 65535 f \n");
  for (let i = 1; i < size; i++) {
    const off = xref[i] || 0;
    push(String(off).padStart(10, "0") + " 00000 n \n");
  }
  push(`trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`);

  const total = offsets[offsets.length - 1];
  const out = new Uint8Array(total);
  let pos = 0;
  for (const b of parts) { out.set(b, pos); pos += b.length; }
  return new Blob([out], { type: "application/pdf" });
}

function stateToPdfPages() {
  recomputeDerived();
  const lines = [];
  const add = (s="") => lines.push(String(s));
  const H = (s) => { add(s); add("-".repeat(Math.min(90, s.length))); };

  const site = resolvedSite(state.meta.siteChoice, state.meta.siteOther);
  const shipTo = resolvedSite(state.buy.shipToChoice, state.buy.shipToOther);

  H("Sourcing Case Record (SOP-19 aligned)");
  add(`Case ID: ${state.meta.caseId}`);
  add(`Created: ${state.meta.created}`);
  add(`Owner: ${state.meta.owner}`);
  add(`Site: ${site}`);
  add("");

  H("1) Start: what do you need? (SOP-19 §5.1)");
  add(`Need: ${state.start.need}`);
  add(`Type: ${state.start.type}`);
  add(`New/change: ${state.start.isChange}`);
  add(`Needed-by: ${state.start.neededBy}`);
  add(`Spec/requirement ref: ${state.start.specRef}`);
  add(`Patient contact: ${state.start.patientContact}`);
  add(`Safety critical: ${state.start.safetyCritical}`);
  add("");

  H("2) Supplier basics (SOP-19 §5.1)");
  add(`Supplier: ${state.supplier.name}`);
  add(`Legal entity: ${state.supplier.legalEntity}`);
  add(`Manufacturing site: ${state.supplier.manufacturingSite}`);
  add(`Contact: ${state.supplier.contactName} (${state.supplier.contactEmail})`);
  if ((state.supplier.notes||"").trim()) { add("Notes:"); wrapLines(state.supplier.notes, 95).forEach(add); }
  add("");

  H("3) Supplier approved in MES? (SOP-19 §5.1)");
  add(`Approved in MES: ${state.approved.inMes}`);
  add("");

  H("4) Risk check (SOP-19 §5.2.1)");
  add("Criteria (Low / Medium / High):");
  add(`- Supplier: ${state.risk.criteria.supplier}`);
  add(`- Performance: ${state.risk.criteria.performance}`);
  add(`- Single source: ${state.risk.criteria.singleSource}`);
  add(`- Quality: ${state.risk.criteria.quality}`);
  add(`- Delivery: ${state.risk.criteria.delivery}`);
  add(`- Safety: ${state.risk.criteria.safety}`);
  add(`Category result: ${state.risk.category}`);
  add("Rationale:");
  wrapLines(state.risk.rationale, 95).forEach(add);
  add("");

  H("5) Due diligence selected (SOP-19 §5.2.2–§5.2.3)");
  const dd = Object.entries(state.diligence.checklist).filter(([,v])=>v).map(([k])=>k);
  add(`Selected items: ${dd.join(", ") || "—"}`);
  if ((state.diligence.risksMitigations||"").trim()) { add("Risks + mitigations:"); wrapLines(state.diligence.risksMitigations, 95).forEach(add); }
  if ((state.diligence.conclusion||"").trim()) { add("Conclusion:"); wrapLines(state.diligence.conclusion, 95).forEach(add); }
  add("");

  H("6) QA planning (SOP-19 §5.3)");
  add(`Will QA approval be required later?: ${state.qaPlan.futureRequired || "—"}`);
  if ((state.qaPlan.notes||"").trim()) { add("Notes:"); wrapLines(state.qaPlan.notes, 95).forEach(add); }
  add("");

  H("7) Buy / Create PO (ERP) (SOP-19 §6)");
  add(`ERP supplier ID: ${state.buy.erpSupplierId || "—"}`);
  add(`Part number / service code: ${state.buy.partOrServiceCode || "—"}`);
  add(`Revision / version: ${state.buy.revision || "—"}`);
  add(`Spec/requirement ref on PO: ${state.buy.specOnPO || "—"}`);
  add(`Ship-to: ${shipTo || "—"}`);
  add(`PO number: ${state.buy.poNumber || "—"}`);
  const checks = Object.entries(state.buy.dqc).filter(([,v])=>v).map(([k])=>k);
  add(`Optional data checks marked: ${checks.join(", ") || "—"}`);
  add("");

  H("8) Receiving inspection level (SOP-19 §6)");
  add(`Inspection level required: ${state.receive.inspectionLevel || "—"}`);
  if ((state.receive.notes||"").trim()) { add("Notes:"); wrapLines(state.receive.notes, 95).forEach(add); }
  add("");

  H("9) Monitoring plan (SOP-19 §5.4)");
  add(`Cadence: ${state.monitor.cadence || "—"}`);
  const track = Object.entries(state.monitor.track).filter(([,v])=>v).map(([k])=>k);
  add(`Tracking: ${track.join(", ") || "—"}`);
  if ((state.monitor.notes||"").trim()) { add("Notes:"); wrapLines(state.monitor.notes, 95).forEach(add); }
  add("");

  H("10) Fix issues (SOP-19 §7)");
  add(`Severity: ${state.fix.severity}`);
  if (state.fix.severity !== "None") {
    add("Containment:");
    wrapLines(state.fix.containment, 95).forEach(add);
    add("Corrective actions:");
    wrapLines(state.fix.actions, 95).forEach(add);
    add(`CAPA required: ${state.fix.capa}`);
    if (state.fix.capa === "Yes") add(`CAPA ref: ${state.fix.capaRef}`);
    add(`Re-evaluation: ${state.fix.reeval}`);
    if (state.fix.reeval === "Yes") { add("Re-evaluation reason:"); wrapLines(state.fix.reevalReason, 95).forEach(add); }
    add(`Outcome: ${state.fix.outcome || "—"}`);
  }

  const pages = [];
  const maxLines = 60;
  for (let i = 0; i < lines.length; i += maxLines) pages.push(lines.slice(i, i + maxLines));
  return pages;
}

function downloadPdf() {
  const pages = stateToPdfPages();
  const blob = buildPdfFromLines(pages);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `sourcing_case_${state.meta.caseId}_${nowStamp()}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}
function downloadJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `sourcing_case_${state.meta.caseId}_${nowStamp()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ---------- Step rendering ---------- */
function renderStep(k) {
  const m = META[k];
  const sub = `${m.sop} • ${m.sys}`;
  const chipsHtml = chip(m.sys, "sys") + chip(m.sop);

  if (k === "start") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Keep it quick:</b> capture what we need for sourcing decisions and clean master data.</div>`);
    b.push(`<div class="grid2">`);
    b.push(field("Owner name", true, inputText("meta.owner", state.meta.owner)));
    b.push(field("Site", true, select("meta.siteChoice", state.meta.siteChoice, SITE_OPTIONS), "Choose one. If Other, type the site name below."));
    b.push(`</div>`);
    if (state.meta.siteChoice === "Other") {
      b.push(field("Site (Other)", true, inputText("meta.siteOther", state.meta.siteOther, "text", "Type the site name")));
    }

    b.push(field("What do you need?", true, textarea("start.need", state.start.need, "One or two sentences.")));
    b.push(`<div class="grid2">`);
    b.push(field("Part or service?", true, select("start.type", state.start.type, ["Part","Service"])));
    b.push(field("New or change?", true, select("start.isChange", state.start.isChange, ["New","Change"])));
    b.push(`</div>`);

    b.push(`<div class="grid2">`);
    b.push(field("Needed-by date", true, `<input type="date" data-path="start.neededBy" value="${escapeAttr(state.start.neededBy || "")}" />`));
    b.push(field("Spec / requirement reference", true, inputText("start.specRef", state.start.specRef, "text", "Doc ID + revision")));
    b.push(`</div>`);

    b.push(field("Patient contact?", true, radioGroup("start.patientContact", state.start.patientContact, ["No","Yes"])));
    b.push(field("Safety critical?", true, radioGroup("start.safetyCritical", state.start.safetyCritical, ["No","Yes"])));

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "supplier") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Data quality tip:</b> use the exact legal entity and the true manufacturing site.</div>`);

    b.push(`<div class="grid2">`);
    b.push(field("Supplier selection", true,
      `
      <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
        <label class="choice" style="padding:10px 12px; margin:0;">
          <input type="radio" name="supplier.mode" data-path="supplier.mode" value="list" ${state.supplier.mode==="list" ? "checked" : ""} />
          <div><div class="choice__t">Select from list</div></div>
        </label>
        <label class="choice" style="padding:10px 12px; margin:0;">
          <input type="radio" name="supplier.mode" data-path="supplier.mode" value="new" ${state.supplier.mode==="new" ? "checked" : ""} />
          <div><div class="choice__t">Add new supplier</div></div>
        </label>
      </div>
      `
    ));
    b.push(`<div></div>`);
    b.push(`</div>`);

    if (state.supplier.mode === "list") {
      const datalist = `
        <input type="text" data-path="supplier.listValue" value="${escapeAttr(state.supplier.listValue || "")}" placeholder="Type to search… (e.g., 'Nolato')" list="supplierList" />
        <datalist id="supplierList">
          ${SUPPLIERS.map(s => `<option value="${escapeAttr(s.display)}"></option>`).join("")}
        </datalist>
        <div class="help">Pick from the list. The legal entity auto-fills. If it differs, edit it.</div>
      `;
      b.push(field("Supplier (type to search)", true, datalist));
      b.push(`<div class="grid2">`);
      b.push(field("Supplier name", true, inputText("supplier.name", state.supplier.name, "text", "Auto-filled from selection")));
      b.push(field("Legal entity", true, inputText("supplier.legalEntity", state.supplier.legalEntity, "text", "Auto-filled from selection")));
      b.push(`</div>`);
    } else {
      b.push(`<div class="grid2">`);
      b.push(field("Supplier name", true, inputText("supplier.name", state.supplier.name)));
      b.push(field("Legal entity (exact)", true, inputText("supplier.legalEntity", state.supplier.legalEntity, "text", "As on invoice/contract")));
      b.push(`</div>`);
    }

    b.push(field("Manufacturing site (where the work happens)", true, inputText("supplier.manufacturingSite", state.supplier.manufacturingSite, "text", "City/address")));
    b.push(`<div class="grid2">`);
    b.push(field("Contact name", true, inputText("supplier.contactName", state.supplier.contactName)));
    b.push(field("Contact email", true, inputText("supplier.contactEmail", state.supplier.contactEmail, "email")));
    b.push(`</div>`);
    b.push(field("Notes (optional)", false, textarea("supplier.notes", state.supplier.notes, "Any context, constraints, or why this supplier.")));

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "approved") {
    const b = [];
    b.push(`<div class="alert alert--warn"><b>Question:</b> Is this supplier already approved in the MES supplier list?</div>`);
    b.push(field("Is the supplier already approved in MES?", true, radioGroup("approved.inMes", state.approved.inMes, ["Yes","No","Unsure"], {
      "Yes":"Approved supplier exists in MES.",
      "No":"Not approved yet.",
      "Unsure":"You don't know yet."
    })));
    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "risk") {
    recomputeDerived();
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Use the same definitions every time.</b> Rate each criterion Low / Medium / High.</div>`);

    const opts = ["Low","Medium","High"];
    const lmhd = {
      Low: "Low risk / well controlled.",
      Medium: "Some risk or uncertainty.",
      High: "High risk or major impact."
    };

    b.push(field("Supplier — criticality to production", true,
      radioGroup("risk.criteria.supplier", state.risk.criteria.supplier, opts, lmhd),
      "The level of criticality of the supplier to the production process."
    ));
    b.push(field("Performance — impact to component performance", true,
      radioGroup("risk.criteria.performance", state.risk.criteria.performance, opts, lmhd),
      "Risk of affecting the performance of manufactured components."
    ));
    b.push(field("Single Source — supply continuity", true,
      radioGroup("risk.criteria.singleSource", state.risk.criteria.singleSource, opts, lmhd),
      "Risk related to being a single source of supply (or hard-to-replace supply)."
    ));
    b.push(field("Quality — defect/quality risk", true,
      radioGroup("risk.criteria.quality", state.risk.criteria.quality, opts, lmhd),
      "Risk to deliver components with quality issues."
    ));
    b.push(field("Delivery — on-time and future capacity", true,
      radioGroup("risk.criteria.delivery", state.risk.criteria.delivery, opts, lmhd),
      "Risk of late delivery or inability to meet future volume."
    ));
    b.push(field("Safety — impact on product safety", true,
      radioGroup("risk.criteria.safety", state.risk.criteria.safety, opts, lmhd),
      "Supplier’s impact on the safety of the product."
    ));

    b.push(field("Rationale (short)", true, textarea("risk.rationale", state.risk.rationale, "1–3 sentences.")));

    const cat = state.risk.category;
    const rule = "Critical if any one criterion is High OR three or more criteria are Medium or High.";
    b.push(`<div class="alert ${cat==="Critical" ? "alert--warn" : "alert--ok"}"><b>Result:</b> ${cat}. <div style="margin-top:6px;">Rule (eQMS/SOP): ${escapeHtml(rule)}</div></div>`);

    return section(m.title, sub, chipsHtml + (cat==="Critical" ? chip("Critical", "warn") : chip("Standard", "ok")), b.join(""));
  }

  if (k === "diligence") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Select what you will do next.</b> You only need one item checked to continue.</div>`);

    b.push(`<div class="grid2">`);
    b.push(checkbox("diligence.checklist.certsOrQms", state.diligence.checklist.certsOrQms,
      "Check certificates / QMS evidence", "Example: ISO 13485 certificate, scope statement, quality manual excerpt."));
    b.push(checkbox("diligence.checklist.capability", state.diligence.checklist.capability,
      "Check capability", "Example: process capability, capacity, key equipment, drawing/spec review."));
    b.push(checkbox("diligence.checklist.sampleOrTrial", state.diligence.checklist.sampleOrTrial,
      "Run a sample or trial order", "Use when you need proof before committing."));
    b.push(checkbox("diligence.checklist.audit", state.diligence.checklist.audit,
      "Plan/perform an audit", "When needed based on risk or performance."));
    b.push(checkbox("diligence.checklist.qualityAgreement", state.diligence.checklist.qualityAgreement,
      "Set up a Quality Agreement", "Recommended for higher-risk suppliers."));
    b.push(checkbox("diligence.checklist.contract", state.diligence.checklist.contract,
      "Set up a commercial contract", "Optional depending on sourcing situation."));
    b.push(`</div>`);

    b.push(field("Risks + mitigations (optional)", false, textarea("diligence.risksMitigations", state.diligence.risksMitigations, "Optional.")));
    b.push(field("Conclusion (optional)", false, textarea("diligence.conclusion", state.diligence.conclusion, "Optional.")));

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "qaPlan") {
    const b = [];
    b.push(`<div class="alert alert--warn"><b>Not a gate.</b> This is planning only so development/prototyping is not blocked.</div>`);
    b.push(field("Will QA approval be required in the future for audit or regulatory purposes?", false,
      radioGroup("qaPlan.futureRequired", state.qaPlan.futureRequired, ["Yes","No","Unsure"])));
    b.push(field("Notes (optional)", false, textarea("qaPlan.notes", state.qaPlan.notes, "Optional. Example: expected timing, triggers, known constraints.")));
    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "buy") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Optional capture:</b> record what you know. None of these fields are required to proceed.</div>`);

    b.push(`<div class="grid2">`);
    b.push(field("ERP supplier ID (optional)", false, inputText("buy.erpSupplierId", state.buy.erpSupplierId)));
    b.push(field("PO number (optional)", false, inputText("buy.poNumber", state.buy.poNumber)));
    b.push(`</div>`);

    b.push(`<div class="grid2">`);
    b.push(field("Part number / service code (optional)", false, inputText("buy.partOrServiceCode", state.buy.partOrServiceCode)));
    b.push(field("Revision / version (optional)", false, inputText("buy.revision", state.buy.revision)));
    b.push(`</div>`);

    b.push(field("Spec / requirement reference on PO (optional)", false, inputText("buy.specOnPO", state.buy.specOnPO)));

    b.push(field("Ship-to (optional)", false, select("buy.shipToChoice", state.buy.shipToChoice, SITE_OPTIONS), "Same site list as Step 1."));
    if (state.buy.shipToChoice === "Other") {
      b.push(field("Ship-to (Other)", true, inputText("buy.shipToOther", state.buy.shipToOther, "text", "Type the ship-to site")));
    }

    b.push(`<hr class="hr" />`);
    b.push(`<div class="help"><b>Optional recommended checks</b> (not required):</div>`);
    b.push(`<div class="grid2">`);
    b.push(checkbox("buy.dqc.legalEntityOk", state.buy.dqc.legalEntityOk, "Legal entity matches", ""));
    b.push(checkbox("buy.dqc.siteOk", state.buy.dqc.siteOk, "Manufacturing site matches", ""));
    b.push(checkbox("buy.dqc.scopeOk", state.buy.dqc.scopeOk, "Scope matches approval", ""));
    b.push(checkbox("buy.dqc.revisionOk", state.buy.dqc.revisionOk, "Spec/revision matches", ""));
    b.push(checkbox("buy.dqc.qaClausesOk", state.buy.dqc.qaClausesOk, "QA clauses referenced", ""));
    b.push(`</div>`);

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "receive") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Outside sourcing scope:</b> we only capture the required inspection level. Nonconformances are tracked in MES.</div>`);
    b.push(field("Inspection level required at receipt (optional)", false,
      select("receive.inspectionLevel", state.receive.inspectionLevel, ["Normal","Enhanced (extra checks)","100% inspection","Test/validation required"])
    ));
    b.push(field("Notes (optional)", false, textarea("receive.notes", state.receive.notes, "Optional. Example: sampling plan, special handling.")));
    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "monitor") {
    const b = [];
    b.push(`<div class="alert alert--ok"><b>Set a plan now.</b> This wizard is for intake; ongoing performance lives in eQMS/MES/ERP.</div>`);

    b.push(field("What will you track? (optional)", false, `
      <div class="grid2">
        ${checkbox("monitor.track.delivery", state.monitor.track.delivery, "Delivery (on-time)", "")}
        ${checkbox("monitor.track.defects", state.monitor.track.defects, "Quality (defects/PPM)", "")}
        ${checkbox("monitor.track.responsiveness", state.monitor.track.responsiveness, "Responsiveness", "")}
        ${checkbox("monitor.track.changes", state.monitor.track.changes, "Supplier changes / notifications", "")}
        ${checkbox("monitor.track.documentation", state.monitor.track.documentation, "Documentation accuracy (CoA/CoC/etc.)", "")}
        ${checkbox("monitor.track.leadTime", state.monitor.track.leadTime, "Lead time stability", "")}
        ${checkbox("monitor.track.cost", state.monitor.track.cost, "Cost / price stability", "")}
        ${checkbox("monitor.track.auditFindings", state.monitor.track.auditFindings, "Audit findings", "")}
      </div>
    `));

    b.push(field("Cadence (optional)", false, select("monitor.cadence", state.monitor.cadence, ["Annual","Bi-annual","Quarterly (during ramp)","Ad-hoc"]), "Optional."));
    b.push(field("Notes (optional)", false, textarea("monitor.notes", state.monitor.notes, "Optional.")));

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "fix") {
    const b = [];
    b.push(`<div class="alert alert--warn"><b>Use when issues occur.</b> If no issues, leave severity as None.</div>`);

    b.push(field("Severity", true, select("fix.severity", state.fix.severity, ["None","Minor","Major"])));

    if (state.fix.severity !== "None") {
      b.push(field("Containment (immediate action)", true, textarea("fix.containment", state.fix.containment, "Example: quarantine, stop use, 100% inspection...")));
      b.push(field("Corrective actions (longer-term)", true, textarea("fix.actions", state.fix.actions, "Example: supplier action plan, spec update, dual source...")));

      b.push(`<div class="grid2">`);
      b.push(field("CAPA required?", true, select("fix.capa", state.fix.capa, ["No","Yes"])));
      b.push(field("Re-evaluation needed?", true, select("fix.reeval", state.fix.reeval, ["No","Yes"])));
      b.push(`</div>`);

      if (state.fix.capa === "Yes") {
        b.push(field("CAPA reference", true, inputText("fix.capaRef", state.fix.capaRef, "text", "CAPA ID")));
      }
      if (state.fix.reeval === "Yes") {
        b.push(field("Re-evaluation reason", true, textarea("fix.reevalReason", state.fix.reevalReason, "Why re-evaluate?")));
      }

      b.push(field("Outcome", true, select("fix.outcome", state.fix.outcome, [
        "Continue monitoring",
        "Increase controls (inspection/audit)",
        "Re-evaluate supplier",
        "Terminate supplier"
      ])));
    }

    return section(m.title, sub, chipsHtml, b.join(""));
  }

  if (k === "summary") {
    recomputeDerived();
    const site = resolvedSite(state.meta.siteChoice, state.meta.siteOther);
    const cat = state.risk.category;
    const b = [];

    b.push(`<div class="grid3">
      <div class="card">
        <div class="card__title">Case ID</div>
        <div style="font-weight:900;">${escapeHtml(state.meta.caseId)}</div>
        <div class="muted" style="margin-top:6px;">Created ${escapeHtml(state.meta.created)}</div>
      </div>
      <div class="card">
        <div class="card__title">Site</div>
        <div style="font-weight:900;">${escapeHtml(site || "—")}</div>
        <div class="muted" style="margin-top:6px;">Owner: ${escapeHtml(state.meta.owner || "—")}</div>
      </div>
      <div class="card">
        <div class="card__title">Supplier criticality</div>
        <div style="font-weight:900;">${escapeHtml(cat || "—")}</div>
        <div class="muted" style="margin-top:6px;">(per eQMS/SOP rule)</div>
      </div>
    </div>`);

    b.push(`<div class="alert alert--ok"><b>Records:</b> download PDF + JSON and attach to your eQMS supplier record / sourcing intake ticket.</div>`);
    b.push(`<div class="nav" style="justify-content:flex-start; gap:10px;">
      <button class="btn" id="btnDownloadJson" type="button">Download JSON</button>
      <button class="btn btn--ghost" id="btnDownloadPdf" type="button">Download PDF</button>
    </div>`);
    b.push(`<pre>${escapeHtml(JSON.stringify(state, null, 2))}</pre>`);

    return section(m.title, `${m.sop} • ${m.sys}`, chipsHtml, b.join(""));
  }

  return section(m.title, sub, chipsHtml, `<div class="muted">Unknown step.</div>`);
}

/* ---------- Main render ---------- */
function render() {
  recomputeDerived();
  save();

  const idx = STEPS.indexOf(step);
  const pct = idx >= 0 ? Math.round(((idx + 1) / STEPS.length) * 100) : 0;
  el.progressBar.style.width = pct + "%";
  el.progressText.textContent = pct + "%";

  // Context chips
  const site = resolvedSite(state.meta.siteChoice, state.meta.siteOther);
  const chips = [];
  chips.push(chip(META[step].sys, "sys"));
  chips.push(chip(META[step].sop));
  if (site) chips.push(chip(site, "ok"));
  const cat = state.risk.category;
  if (cat === "Critical") chips.push(chip("Critical", "warn"));
  if (cat === "Standard") chips.push(chip("Standard", "ok"));
  el.contextChips.innerHTML = chips.join("");

  // Sidebar steps
  el.stepList.innerHTML = STEPS.map((k, i) => {
    const active = k === step;
    const done = i < idx;
    const klass = active ? "stepItem stepItem--active" : done ? "stepItem stepItem--done" : "stepItem";
    return `
      <div class="${klass}">
        <div class="stepItem__title">${escapeHtml(META[k].title)}</div>
        <div class="stepItem__meta">${escapeHtml(META[k].sop)} • ${escapeHtml(META[k].sys)}</div>
      </div>
    `;
  }).join("");

  // Content
  el.stepContent.innerHTML = renderStep(step);

  updateValidationUI();

  // Nav
  el.btnBack.disabled = (step === STEPS[0]);
  el.btnNext.textContent = (step === "summary") ? "Done" : "Next";

  // Summary hooks
  const btnJ = document.getElementById("btnDownloadJson");
  if (btnJ) btnJ.addEventListener("click", downloadJson, { once: true });
  const btnP = document.getElementById("btnDownloadPdf");
  if (btnP) btnP.addEventListener("click", downloadPdf, { once: true });
}

function updateValidationUI() {
  recomputeDerived();
  save();
  const missing = validate(step);
  if (missing.length) {
    el.missingBox.innerHTML = `
      <div class="alert alert--bad">
        <div style="font-weight:900;">Finish these items to continue:</div>
        <ul style="margin:8px 0 0 18px; padding:0;">
          ${missing.map(m => `<li>${escapeHtml(m)}</li>`).join("")}
        </ul>
      </div>
    `;
  } else {
    el.missingBox.innerHTML = ``;
  }
  el.btnNext.disabled = missing.length > 0 || step === "summary";
}

/* ---------- Navigation ---------- */
el.btnBack.addEventListener("click", () => {
  const i = STEPS.indexOf(step);
  step = (i > 0) ? STEPS[i - 1] : step;
  render();
});
el.btnNext.addEventListener("click", () => {
  const missing = validate(step);
  if (missing.length) return;
  const i = STEPS.indexOf(step);
  step = (i >= 0 && i < STEPS.length - 1) ? STEPS[i + 1] : "summary";
  render();
});

el.btnNewCase.addEventListener("click", () => {
  if (!confirm("Start a new case? This clears saved data in this browser.")) return;
  state = defaultState();
  step = "start";
  save();
  render();
});

el.btnCopyJson.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
    alert("JSON copied to clipboard.");
  } catch {
    alert("Copy failed. Use Summary to download JSON.");
  }
});

/* ---------- State setting ---------- */
function setByPath(path, value) {
  const parts = path.split(".");
  let obj = state;
  for (let i = 0; i < parts.length - 1; i++) {
    obj = obj[parts[i]];
    if (obj == null) return;
  }
  obj[parts[parts.length - 1]] = value;
}

/* ---------- Input handling (focus-safe) ---------- */
document.body.addEventListener("input", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const path = t.getAttribute("data-path");
  if (!path) return;

  if (t instanceof HTMLInputElement) {
    if (t.type === "text" || t.type === "email") {
      setByPath(path, t.value);
      // Supplier list auto-fill
      if (path === "supplier.listValue") {
        const match = SUPPLIERS.find(s => s.display === t.value);
        if (match) {
          state.supplier.name = match.name;
          state.supplier.legalEntity = match.legal;
        }
      }
      save();
      updateValidationUI();
      return;
    }
    if (t.type === "date") {
      setByPath(path, t.value);
      save();
      updateValidationUI();
      return;
    }
  }
  if (t instanceof HTMLTextAreaElement) {
    setByPath(path, t.value);
    save();
    updateValidationUI();
    return;
  }
});

document.body.addEventListener("change", (e) => {
  const t = e.target;
  if (!(t instanceof HTMLElement)) return;
  const path = t.getAttribute("data-path");
  if (!path) return;

  if (t instanceof HTMLInputElement && (t.type === "checkbox" || t.type === "radio")) {
    setByPath(path, t.type === "checkbox" ? t.checked : t.value);
    render(); // UI may change (Other fields, mode changes, etc.)
    return;
  }
  if (t instanceof HTMLSelectElement) {
    setByPath(path, t.value);
    render();
    return;
  }
  if (t instanceof HTMLInputElement && t.type === "date") {
    setByPath(path, t.value);
    render();
    return;
  }

  setByPath(path, (t instanceof HTMLInputElement && t.type === "checkbox") ? t.checked : t.value);
  render();
});

// Initialize
render();
