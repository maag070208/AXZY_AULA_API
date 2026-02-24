import { PrismaClient, UserRole, TireType } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Iniciando seed de usuarios...");

  // Hashear la contraseña por defecto
  const passwordHash = await bcrypt.hash("123456", 10);

  const users = [
    {
      username: "admin",
      name: "Admin",
      lastName: "Principal",
      password: passwordHash,
      role: UserRole.ADMIN,
    },
    {
      username: "asael",
      name: "Asael",
      lastName: "Cajero 1",
      password: passwordHash,
      role: UserRole.CAJERO,
    },
    {
      username: "karla",
      name: "Karla",
      lastName: "Cajero 2",
      password: passwordHash,
      role: UserRole.CAJERO,
    },
    {
      username: "marco",
      name: "Marco",
      lastName: "Técnico",
      password: passwordHash,
      role: UserRole.TECNICO,
    },
    {
      username: "supervisor", // Cambié la segunda 'karla' por 'supervisor' para que el username sea único
      name: "Karla Sup",
      lastName: "Supervisora",
      password: passwordHash,
      role: UserRole.SUPERVISOR,
    },
  ];

  for (const u of users) {
    const user = await prisma.user.upsert({
      where: { username: u.username },
      update: {
          role: u.role,
          password: passwordHash,
      },
      create: u,
    });
    console.log(`Usuario creado/actualizado: ${user.username} con rol ${user.role}`);
  }

  // --- 10 Ubicaciones ---
  console.log("Iniciando seed de ubicaciones...");
  const locationsData = Array.from({ length: 10 }).map((_, i) => ({
    name: `Pasillo ${String.fromCharCode(65 + Math.floor(i / 2))} - Nivel ${(i % 2) + 1}`,
    aisle: `Pasillo ${String.fromCharCode(65 + Math.floor(i / 2))}`,
    level: `Nivel ${(i % 2) + 1}`,
    description: `Ubicación principal generada`,
  }));

  const createdLocations: any[] = [];
  for (const loc of locationsData) {
    const created = await prisma.location.upsert({
      where: { name: loc.name },
      update: {},
      create: loc,
    });
    createdLocations.push(created);
  }
  console.log(`Se crearon/verificaron ${createdLocations.length} ubicaciones.`);

  // --- 100 Llantas ---
  console.log("Iniciando seed de llantas (100 aleatorias)...");
  const brands = ["Michelin", "Goodyear", "Bridgestone", "Pirelli", "Continental", "Hankook", "Yokohama"];
  const models = ["Pilot Sport 4", "Eagle F1", "Potenza", "P Zero", "PremiumContact 6", "Ventus V12", "Advan Sport"];
  const sizes = [
    "175/70R13", 
    "185/60R14", 
    "195/65R15", 
    "205/55R16", 
    "225/45R17", 
    "235/40R18", 
    "245/35R19", 
    "275/40R20", 
    "31x10.5R15"
  ];
  const types = ["NUEVA" as any, "SEMINUEVA" as any, "GALLITO" as any];

  const tiresData = Array.from({ length: 100 }).map((_, i) => {
    const brand = brands[Math.floor(Math.random() * brands.length)];
    const model = models[Math.floor(Math.random() * models.length)];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const cost = Math.floor(Math.random() * 1500) + 500;
    const price = cost + Math.floor(Math.random() * 1000) + 200;
    const currentStock = Math.floor(Math.random() * 20) + 1;
    const location = createdLocations[Math.floor(Math.random() * createdLocations.length)];

    return {
      brand,
      model,
      size,
      type,
      cost,
      price,
      currentStock,
      minStock: 5,
      sku: `SEED-TIRE-${Date.now()}-${i}`,
      locationId: location.id,
    };
  });

  const createdTires = await prisma.tire.createMany({
    data: tiresData,
    skipDuplicates: true,
  });

  console.log(`Se insertaron ${createdTires.count} llantas en el inventario.`);

  // --- 5 Servicios ---
  console.log("Iniciando seed de servicios...");
  const servicesData = [
    { name: "Parchado de lona", basePrice: 100, category: "Reparación", description: "Parche convencional para llanta" },
    { name: "2do Parche de lona misma llanta", basePrice: 50, category: "Reparación", description: "Precio especial por segundo parche en la misma llanta" },
    { name: "Parchado de ploga", basePrice: 120, category: "Reparación", description: "Parche tipo ploga" },
    { name: "2do Parche de ploga misma llanta", basePrice: 60, category: "Reparación", description: "Precio especial por segunda ploga en la misma llanta" },
    { name: "Rotacion de llanta", basePrice: 80, category: "Mantenimiento", description: "Servicio de rotación de posición de llantas" },
  ];

  const createdServices = [];
  for (const srv of servicesData) {
    let existingService = await prisma.service.findFirst({
      where: { name: srv.name },
    });

    if (existingService) {
      existingService = await prisma.service.update({
        where: { id: existingService.id },
        data: { basePrice: srv.basePrice },
      });
    } else {
      existingService = await prisma.service.create({
        data: srv,
      });
    }
    createdServices.push(existingService);
  }
  
  console.log(`Se crearon/verificaron ${createdServices.length} servicios.`);

  console.log("Seed terminado exitosamente.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
