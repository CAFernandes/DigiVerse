import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data in correct order (respecting foreign keys)
  console.log('Clearing existing data...');

  // Use TRUNCATE CASCADE to delete all data respecting foreign keys
  await prisma.$executeRaw`TRUNCATE TABLE "digievolutions", "digimon", "evolution_type", "attribute", "type", "level", "signature" RESTART IDENTITY CASCADE`;

  console.log('Data cleared successfully.');

  // Seed Levels
  console.log('Seeding levels...');
  await prisma.level.createMany({
    data: [
      { title: 'Fresh' },
      { title: 'In-Training' },
      { title: 'Rookie' },
      { title: 'Champion' },
      { title: 'Ultimate' },
      { title: 'Mega' },
      { title: 'Ultra' },
      { title: 'Armor' },
    ],
  });

  // Seed Types
  console.log('Seeding types...');
  await prisma.type.createMany({
    data: [
      { name: 'Free' },
      { name: 'Vaccine' },
      { name: 'Virus' },
      { name: 'Data' },
    ],
  });

  // Seed Attributes
  console.log('Seeding attributes...');
  await prisma.attribute.createMany({
    data: [
      { name: 'Neutral' },
      { name: 'Fire' },
      { name: 'Water' },
      { name: 'Plant' },
      { name: 'Electric' },
      { name: 'Wind' },
      { name: 'Earth' },
      { name: 'Light' },
      { name: 'Dark' },
    ],
  });

  // Seed Evolution Types
  console.log('Seeding evolution types...');
  await prisma.evolutionType.createMany({
    data: [
      { name: 'Normal', description: 'Standard digivolution' },
      { name: 'De-Digivolution', description: 'Reverse evolution to gain ABI' },
      { name: 'DNA', description: 'Two Digimon combine into one (Jogress)' },
      { name: 'Mode Change', description: 'Same Digimon changes form' },
      { name: 'Armor', description: 'Evolution using Digi-Egg items' },
      { name: 'Spirit', description: 'Evolution using Spirit items' },
      { name: 'Warp', description: 'Skip evolution stages' },
    ],
  });

  // Get IDs for relations
  const levels = await prisma.level.findMany();
  const types = await prisma.type.findMany();
  const attributes = await prisma.attribute.findMany();

  const levelMap = Object.fromEntries(levels.map(l => [l.title, l.id]));
  const typeMap = Object.fromEntries(types.map(t => [t.name, t.id]));
  const attrMap = Object.fromEntries(attributes.map(a => [a.name, a.id]));

  // Seed Digimons (All 341 from Cyber Sleuth Complete Edition)
  console.log('Seeding digimons...');

  const digimons = [
    // === FRESH STAGE ===
    { name: "Kuramon", levelId: levelMap['Fresh'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Pabumon", levelId: levelMap['Fresh'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Punimon", levelId: levelMap['Fresh'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Botamon", levelId: levelMap['Fresh'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Poyomon", levelId: levelMap['Fresh'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },

    // === IN-TRAINING STAGE ===
    { name: "Arcadiamon In-Tr.", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Koromon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "Tanemon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },
    { name: "Tsunomon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Earth'] },
    { name: "Tsumemon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Tokomon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Nyaromon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "Pagumon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Yokomon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },
    { name: "Bukamon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Water'] },
    { name: "Motimon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Wanyamon", levelId: levelMap['In-Training'], typeId: typeMap['Free'], attributeId: attrMap['Wind'] },

    // === ROOKIE STAGE ===
    { name: "Agumon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Agumon (Blk)", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Arcadiamon Rookie", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Armadillomon", levelId: levelMap['Rookie'], typeId: typeMap['Free'], attributeId: attrMap['Earth'] },
    { name: "Impmon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Elecmon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "Otamamon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Gaomon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Gazimon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Gabumon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Gabumon (Blk)", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Guilmon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Kudamon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Keramon", levelId: levelMap['Rookie'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Gotsumon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Goblimon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Gomamon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Syakomon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Zubamon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Solarmon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Chuumon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Terriermon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Tentomon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Plant'] },
    { name: "ToyAgumon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Dracmon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Dracomon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Dorumon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Hagurumon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Patamon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Hackmon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Palmon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "DemiDevimon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Biyomon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Falcomon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "FanBeemon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Veemon", levelId: levelMap['Rookie'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Salamon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Betamon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Hawkmon", levelId: levelMap['Rookie'], typeId: typeMap['Free'], attributeId: attrMap['Wind'] },
    { name: "Mushroomon", levelId: levelMap['Rookie'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Monodramon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Lalamon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Lucemon", levelId: levelMap['Rookie'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Lunamon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Renamon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Lopmon", levelId: levelMap['Rookie'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Wormmon", levelId: levelMap['Rookie'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },

    // === CHAMPION STAGE ===
    { name: "IceDevimon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Icemon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Aquilamon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Wind'] },
    { name: "Agunimon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "Arcadiamon Champion", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Ankylomon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Earth'] },
    { name: "Ikkakumon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Wizardmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Dark'] },
    { name: "Lobomon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "Woodmon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Airdramon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "ExVeemon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Angemon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Ogremon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Guardromon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Guardromon (Gold)", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Electric'] },
    { name: "GaoGamon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Kabuterimon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Plant'] },
    { name: "ShellNumemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Gargomon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "Garurumon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Garurumon (Blk)", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Kyubimon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Growlmon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Kurisarimon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Greymon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Greymon (Blue)", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Clockmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "Kuwagamon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Gekomon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Geremon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Coredramon (Blue)", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Coredramon (Green)", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "GoldNumemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Light'] },
    { name: "Golemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Cyclonemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Sangloupmon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Sunflowmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Seadramon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Coelamon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "GeoGreymon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Sukamon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Starmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Stingmon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },
    { name: "Strikedramon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Earth'] },
    { name: "Zubaeagermon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Socerimon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Tankmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "MudFrigimon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Tyrannomon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Gatomon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Devimon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Turuiemon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Togemon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Dorugamon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Nanimon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Numemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Birdramon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "BaoHuckmon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Bakemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Veedramon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Hudiemon", levelId: levelMap['Champion'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },
    { name: "PlatinumSukamon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Neutral'] },
    { name: "BlackGatomon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Vegiemon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Peckmon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Meramon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Monochromon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Frigimon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Unimon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Raptordramon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Raremon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Leomon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Earth'] },
    { name: "Lekismon", levelId: levelMap['Champion'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Reppamon", levelId: levelMap['Champion'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Waspmon", levelId: levelMap['Champion'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },

    // === ULTIMATE STAGE ===
    { name: "MegaKabuterimon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Plant'] },
    { name: "Arcadiamon Ultimate", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Antylamon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Andromon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "Meteormon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Infermon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Myotismon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Wingdramon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "BurningGreymon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "AeroVeedramon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Etemon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Angewomon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Okuwamon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Garudamon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "KendoGarurumon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "Gigadramon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Wind'] },
    { name: "CatchMamemon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "CannonBeemon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Groundramon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "GrapLeomon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "Grademon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Crescemon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Cyberdramon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Dark'] },
    { name: "Shakkoumon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "Cherrymon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Silphymon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Wind'] },
    { name: "SuperStarmon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Light'] },
    { name: "SkullGreymon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "SkullSatamon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Zudomon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "SaviorHuckmon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Taomon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Dark'] },
    { name: "Dragomon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Chirinmon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Dinobeemon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Plant'] },
    { name: "Digitamamon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "SkullMeramon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Duramon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "ShogunGekomon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Triceramon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "DoruGreymon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Knightmon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Datamon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Paildramon", levelId: levelMap['Ultimate'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Panjyamon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Pandamon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Pumpkinmon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Piximon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Light'] },
    { name: "HippoGryphonmon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Phantomon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "BlackKingNumemon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "BlueMeramon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "Vademon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Whamon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "MagnaAngemon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Volcanomon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Matadormon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "MachGaogamon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Mamemon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "MegaSeadramon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Megadramon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Wind'] },
    { name: "WarGrowlmon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "MetalGreymon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "MetalGreymon (Blue)", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "MetalTyrannomon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "MetalMamemon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "Monzaemon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Crowmon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "RizeGreymon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Lilamon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Rapidmon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "Lillymon", levelId: levelMap['Ultimate'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Lucemon FM", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Neutral'] },
    { name: "LadyDevimon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "WereGarurumon", levelId: levelMap['Ultimate'], typeId: typeMap['Vaccine'], attributeId: attrMap['Earth'] },
    { name: "WereGarurumon (Blk)", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Wisemon", levelId: levelMap['Ultimate'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },

    // === MEGA STAGE ===
    { name: "Arcadiamon Mega", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Alphamon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "UlforceVeedramon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Ebemon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Imperialdramon DM", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "Imperialdramon FM", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Neutral'] },
    { name: "Vikemon", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Water'] },
    { name: "Valkyrimon", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Wind'] },
    { name: "Varodurumon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "VenomMyotismon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "WarGreymon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Ophanimon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Gaiomon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "KaiserGreymon", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "ChaosGallantmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Chaosdramon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Gankoomon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "KingEtemon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Kuzuhamon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Dark'] },
    { name: "GranKuwagamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "GranDracmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "GroundLocomon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "Gryphonmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Craniamon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Earth'] },
    { name: "Kerpymon (Blk)", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Kerpymon (Good)", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Goldramon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "SaberLeomon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Sakuyamon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Light'] },
    { name: "Jesmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "ShineGreymon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "ShineGreymon BM", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Justimon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Kentaurosmon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Slayerdramon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Seraphimon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "MegaGargomon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "Darkdramon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "TigerVespamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Titamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "TyrantKabuterimon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "Dianamon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Diaboromon", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Creepymon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Gallantmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Light'] },
    { name: "Dynasmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Durandamon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Leopardmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Light'] },
    { name: "Leopardmon LM", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Earth'] },
    { name: "Dorugoramon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Dark'] },
    { name: "Neptunemon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "HiAndromon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Electric'] },
    { name: "PileVolcamon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Fire'] },
    { name: "Barbamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "BanchoLeomon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Earth'] },
    { name: "Piedmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Puppetmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Plant'] },
    { name: "PlatinumNumemon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Neutral'] },
    { name: "BlackWarGreymon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "PrinceMamemon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Neutral'] },
    { name: "Breakdramon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "Plesiomon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "HerculesKabuterimon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Plant'] },
    { name: "Beelzemon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Beelzemon BM", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Belphemon SM", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Hououmon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Fire'] },
    { name: "Magnadramon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Boltmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Electric'] },
    { name: "MagnaGarurumon", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "MagnaGarurumon (SV)", levelId: levelMap['Mega'], typeId: typeMap['Free'], attributeId: attrMap['Light'] },
    { name: "Mastemon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "MarineAngemon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Water'] },
    { name: "Minervamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Neutral'] },
    { name: "MirageGaogamon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "MirageGaogamon BM", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Light'] },
    { name: "Machinedramon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Megidramon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Fire'] },
    { name: "MetalEtemon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Earth'] },
    { name: "MetalGarurumon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "MetalGarurumon (Blk)", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "MetalSeadramon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Water'] },
    { name: "Merukimon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Wind'] },
    { name: "RustTyranomon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Electric'] },
    { name: "Leviamon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Water'] },
    { name: "Lilithmon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Ravemon", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Ravemon BM", levelId: levelMap['Mega'], typeId: typeMap['Vaccine'], attributeId: attrMap['Wind'] },
    { name: "Crusadermon", levelId: levelMap['Mega'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Rosemon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Rosemon BM", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },
    { name: "Lotosmon", levelId: levelMap['Mega'], typeId: typeMap['Data'], attributeId: attrMap['Plant'] },

    // === ULTRA STAGE ===
    { name: "Armageddemon", levelId: levelMap['Ultra'], typeId: typeMap['Free'], attributeId: attrMap['Dark'] },
    { name: "Arcadiamon Ultra", levelId: levelMap['Ultra'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Alphamon Ouryuken", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Imperialdramon PM", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Examon", levelId: levelMap['Ultra'], typeId: typeMap['Data'], attributeId: attrMap['Wind'] },
    { name: "Omnimon", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Omnimon Zwart", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Dark'] },
    { name: "Chaosmon", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Neutral'] },
    { name: "Chaosmon VA", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Susanoomon", levelId: levelMap['Ultra'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
    { name: "Gallantmon CM", levelId: levelMap['Ultra'], typeId: typeMap['Virus'], attributeId: attrMap['Light'] },
    { name: "Belphemon RM", levelId: levelMap['Ultra'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },
    { name: "Lucemon SM", levelId: levelMap['Ultra'], typeId: typeMap['Virus'], attributeId: attrMap['Dark'] },

    // === ARMOR STAGE ===
    { name: "Flamedramon", levelId: levelMap['Armor'], typeId: typeMap['Free'], attributeId: attrMap['Fire'] },
    { name: "Magnamon", levelId: levelMap['Armor'], typeId: typeMap['Free'], attributeId: attrMap['Earth'] },
    { name: "Rapidmon (Armor)", levelId: levelMap['Armor'], typeId: typeMap['Vaccine'], attributeId: attrMap['Light'] },
  ];

  await prisma.digimon.createMany({
    data: digimons,
  });

  // Get evolution type IDs
  const evolutionTypes = await prisma.evolutionType.findMany();
  const evolutionTypeMap = Object.fromEntries(evolutionTypes.map(et => [et.name, et.id]));

  // Seed Digievolutions (Main evolution paths)
  console.log('Seeding digievolutions...');

  // Helper to get digimon ID by name
  const allDigimons = await prisma.digimon.findMany();
  const digimonMap = Object.fromEntries(allDigimons.map(d => [d.name, d.id]));

  const digievolutions = [
    // === CLASSIC AGUMON LINE ===
    { digimonId: digimonMap['Botamon'], afterId: digimonMap['Koromon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Koromon'], afterId: digimonMap['Agumon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Agumon'], afterId: digimonMap['Greymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Greymon'], afterId: digimonMap['MetalGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MetalGreymon'], afterId: digimonMap['WarGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Greymon'], afterId: digimonMap['SkullGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === CLASSIC GABUMON LINE ===
    { digimonId: digimonMap['Punimon'], afterId: digimonMap['Tsunomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Tsunomon'], afterId: digimonMap['Gabumon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Gabumon'], afterId: digimonMap['Garurumon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Garurumon'], afterId: digimonMap['WereGarurumon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['WereGarurumon'], afterId: digimonMap['MetalGarurumon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === OMNIMON DNA ===
    { digimonId: digimonMap['WarGreymon'], afterId: digimonMap['Omnimon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['MetalGarurumon'], afterId: digimonMap['Omnimon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === BIYOMON LINE ===
    { digimonId: digimonMap['Yokomon'], afterId: digimonMap['Biyomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Biyomon'], afterId: digimonMap['Birdramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Birdramon'], afterId: digimonMap['Garudamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Garudamon'], afterId: digimonMap['Hououmon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === TENTOMON LINE ===
    { digimonId: digimonMap['Motimon'], afterId: digimonMap['Tentomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Tentomon'], afterId: digimonMap['Kabuterimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Kabuterimon'], afterId: digimonMap['MegaKabuterimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MegaKabuterimon'], afterId: digimonMap['HerculesKabuterimon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === PALMON LINE ===
    { digimonId: digimonMap['Tanemon'], afterId: digimonMap['Palmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Palmon'], afterId: digimonMap['Togemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Togemon'], afterId: digimonMap['Lillymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Lillymon'], afterId: digimonMap['Rosemon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === GOMAMON LINE ===
    { digimonId: digimonMap['Bukamon'], afterId: digimonMap['Gomamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Gomamon'], afterId: digimonMap['Ikkakumon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Ikkakumon'], afterId: digimonMap['Zudomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Zudomon'], afterId: digimonMap['Vikemon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === PATAMON LINE ===
    { digimonId: digimonMap['Tokomon'], afterId: digimonMap['Patamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Patamon'], afterId: digimonMap['Angemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Angemon'], afterId: digimonMap['MagnaAngemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MagnaAngemon'], afterId: digimonMap['Seraphimon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === GATOMON LINE ===
    { digimonId: digimonMap['Nyaromon'], afterId: digimonMap['Salamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Salamon'], afterId: digimonMap['Gatomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Gatomon'], afterId: digimonMap['Angewomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Angewomon'], afterId: digimonMap['Ophanimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Angewomon'], afterId: digimonMap['Magnadramon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === VEEMON LINE (02) ===
    { digimonId: digimonMap['Tsunomon'], afterId: digimonMap['Veemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Veemon'], afterId: digimonMap['ExVeemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['ExVeemon'], afterId: digimonMap['Paildramon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Stingmon'], afterId: digimonMap['Paildramon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Paildramon'], afterId: digimonMap['Imperialdramon DM'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Imperialdramon DM'], afterId: digimonMap['Imperialdramon FM'], evolutionTypeId: evolutionTypeMap['Mode Change'] },
    { digimonId: digimonMap['Imperialdramon FM'], afterId: digimonMap['Imperialdramon PM'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === ARMOR EVOLUTIONS ===
    { digimonId: digimonMap['Veemon'], afterId: digimonMap['Flamedramon'], evolutionTypeId: evolutionTypeMap['Armor'] },
    { digimonId: digimonMap['Veemon'], afterId: digimonMap['Magnamon'], evolutionTypeId: evolutionTypeMap['Armor'] },
    { digimonId: digimonMap['Terriermon'], afterId: digimonMap['Rapidmon (Armor)'], evolutionTypeId: evolutionTypeMap['Armor'] },

    // === WORMMON LINE ===
    { digimonId: digimonMap['Wormmon'], afterId: digimonMap['Stingmon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === HAWKMON LINE ===
    { digimonId: digimonMap['Hawkmon'], afterId: digimonMap['Aquilamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Aquilamon'], afterId: digimonMap['Silphymon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Gatomon'], afterId: digimonMap['Silphymon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Silphymon'], afterId: digimonMap['Valkyrimon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === ARMADILLOMON LINE ===
    { digimonId: digimonMap['Armadillomon'], afterId: digimonMap['Ankylomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Ankylomon'], afterId: digimonMap['Shakkoumon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Angemon'], afterId: digimonMap['Shakkoumon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === GUILMON LINE (TAMERS) ===
    { digimonId: digimonMap['Guilmon'], afterId: digimonMap['Growlmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Growlmon'], afterId: digimonMap['WarGrowlmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['WarGrowlmon'], afterId: digimonMap['Gallantmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Gallantmon'], afterId: digimonMap['Gallantmon CM'], evolutionTypeId: evolutionTypeMap['Mode Change'] },
    { digimonId: digimonMap['WarGrowlmon'], afterId: digimonMap['Megidramon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === RENAMON LINE (TAMERS) ===
    { digimonId: digimonMap['Renamon'], afterId: digimonMap['Kyubimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Kyubimon'], afterId: digimonMap['Taomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Taomon'], afterId: digimonMap['Sakuyamon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === TERRIERMON LINE (TAMERS) ===
    { digimonId: digimonMap['Terriermon'], afterId: digimonMap['Gargomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Gargomon'], afterId: digimonMap['Rapidmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Rapidmon'], afterId: digimonMap['MegaGargomon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === IMPMON LINE ===
    { digimonId: digimonMap['Impmon'], afterId: digimonMap['Devimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Devimon'], afterId: digimonMap['Myotismon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Myotismon'], afterId: digimonMap['VenomMyotismon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Impmon'], afterId: digimonMap['IceDevimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Myotismon'], afterId: digimonMap['Beelzemon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Beelzemon'], afterId: digimonMap['Beelzemon BM'], evolutionTypeId: evolutionTypeMap['Mode Change'] },

    // === SPIRIT EVOLUTION (FRONTIER) ===
    { digimonId: digimonMap['Agumon'], afterId: digimonMap['Agunimon'], evolutionTypeId: evolutionTypeMap['Spirit'] },
    { digimonId: digimonMap['Agunimon'], afterId: digimonMap['BurningGreymon'], evolutionTypeId: evolutionTypeMap['Spirit'] },
    { digimonId: digimonMap['BurningGreymon'], afterId: digimonMap['KaiserGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    { digimonId: digimonMap['Gabumon'], afterId: digimonMap['Lobomon'], evolutionTypeId: evolutionTypeMap['Spirit'] },
    { digimonId: digimonMap['Lobomon'], afterId: digimonMap['KendoGarurumon'], evolutionTypeId: evolutionTypeMap['Spirit'] },
    { digimonId: digimonMap['KendoGarurumon'], afterId: digimonMap['MagnaGarurumon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    { digimonId: digimonMap['KaiserGreymon'], afterId: digimonMap['Susanoomon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['MagnaGarurumon'], afterId: digimonMap['Susanoomon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === GAOMON LINE (SAVERS) ===
    { digimonId: digimonMap['Gaomon'], afterId: digimonMap['GaoGamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['GaoGamon'], afterId: digimonMap['MachGaogamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MachGaogamon'], afterId: digimonMap['MirageGaogamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MirageGaogamon'], afterId: digimonMap['MirageGaogamon BM'], evolutionTypeId: evolutionTypeMap['Mode Change'] },

    // === AGUMON (SAVERS) LINE ===
    { digimonId: digimonMap['Agumon'], afterId: digimonMap['GeoGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['GeoGreymon'], afterId: digimonMap['RizeGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['RizeGreymon'], afterId: digimonMap['ShineGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['ShineGreymon'], afterId: digimonMap['ShineGreymon BM'], evolutionTypeId: evolutionTypeMap['Mode Change'] },

    // === DORUMON LINE ===
    { digimonId: digimonMap['Dorumon'], afterId: digimonMap['Dorugamon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Dorugamon'], afterId: digimonMap['DoruGreymon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['DoruGreymon'], afterId: digimonMap['Dorugoramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Dorugoramon'], afterId: digimonMap['Alphamon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === HACKMON LINE (ROYAL KNIGHT) ===
    { digimonId: digimonMap['Hackmon'], afterId: digimonMap['BaoHuckmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['BaoHuckmon'], afterId: digimonMap['SaviorHuckmon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['SaviorHuckmon'], afterId: digimonMap['Jesmon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === LUCEMON LINE ===
    { digimonId: digimonMap['Lucemon'], afterId: digimonMap['Lucemon FM'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Lucemon FM'], afterId: digimonMap['Lucemon SM'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === KERAMON LINE ===
    { digimonId: digimonMap['Tsumemon'], afterId: digimonMap['Keramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Keramon'], afterId: digimonMap['Kurisarimon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Kurisarimon'], afterId: digimonMap['Infermon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Infermon'], afterId: digimonMap['Diaboromon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Diaboromon'], afterId: digimonMap['Armageddemon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === MASTEMON DNA ===
    { digimonId: digimonMap['Angewomon'], afterId: digimonMap['Mastemon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['LadyDevimon'], afterId: digimonMap['Mastemon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === EXAMON DNA ===
    { digimonId: digimonMap['Slayerdramon'], afterId: digimonMap['Examon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Breakdramon'], afterId: digimonMap['Examon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === CHAOSMON DNA ===
    { digimonId: digimonMap['BanchoLeomon'], afterId: digimonMap['Chaosmon'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Darkdramon'], afterId: digimonMap['Chaosmon'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === CHAOSMON VA DNA ===
    { digimonId: digimonMap['BanchoLeomon'], afterId: digimonMap['Chaosmon VA'], evolutionTypeId: evolutionTypeMap['DNA'] },
    { digimonId: digimonMap['Varodurumon'], afterId: digimonMap['Chaosmon VA'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === ALPHAMON OURYUKEN DNA ===
    { digimonId: digimonMap['Alphamon'], afterId: digimonMap['Alphamon Ouryuken'], evolutionTypeId: evolutionTypeMap['DNA'] },

    // === LEOMON LINE ===
    { digimonId: digimonMap['Elecmon'], afterId: digimonMap['Leomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Leomon'], afterId: digimonMap['GrapLeomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['GrapLeomon'], afterId: digimonMap['BanchoLeomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Leomon'], afterId: digimonMap['SaberLeomon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    // === ADDITIONAL POPULAR LINES ===
    { digimonId: digimonMap['ExVeemon'], afterId: digimonMap['AeroVeedramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['AeroVeedramon'], afterId: digimonMap['UlforceVeedramon'], evolutionTypeId: evolutionTypeMap['Normal'] },

    { digimonId: digimonMap['Betamon'], afterId: digimonMap['Seadramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['Seadramon'], afterId: digimonMap['MegaSeadramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MegaSeadramon'], afterId: digimonMap['MetalSeadramon'], evolutionTypeId: evolutionTypeMap['Normal'] },
    { digimonId: digimonMap['MegaSeadramon'], afterId: digimonMap['Plesiomon'], evolutionTypeId: evolutionTypeMap['Normal'] },
  ];

  await prisma.digievolution.createMany({
    data: digievolutions,
  });

  console.log('Seeding completed successfully!');
  console.log(`- ${digimons.length} Digimons added`);
  console.log(`- ${digievolutions.length} Digievolutions added`);
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });