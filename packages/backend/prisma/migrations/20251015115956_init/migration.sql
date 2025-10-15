-- CreateTable
CREATE TABLE "level" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,

    CONSTRAINT "level_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "type" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "attribute" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "attribute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "evolution_type" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,

    CONSTRAINT "evolution_type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "digimon" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "level" INTEGER NOT NULL,
    "type" INTEGER,
    "attribute" INTEGER,

    CONSTRAINT "digimon_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "digievolutions" (
    "id" SERIAL NOT NULL,
    "digimon" INTEGER NOT NULL,
    "after" INTEGER,
    "evolution_type" INTEGER NOT NULL,

    CONSTRAINT "digievolutions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "signature" (
    "id" SERIAL NOT NULL,
    "key" TEXT NOT NULL,

    CONSTRAINT "signature_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "level_title_key" ON "level"("title");

-- CreateIndex
CREATE UNIQUE INDEX "type_name_key" ON "type"("name");

-- CreateIndex
CREATE UNIQUE INDEX "attribute_name_key" ON "attribute"("name");

-- CreateIndex
CREATE UNIQUE INDEX "evolution_type_name_key" ON "evolution_type"("name");

-- CreateIndex
CREATE UNIQUE INDEX "digimon_name_key" ON "digimon"("name");

-- CreateIndex
CREATE INDEX "Search by Name" ON "digimon"("name");

-- CreateIndex
CREATE INDEX "Search by Level" ON "digimon"("level");

-- CreateIndex
CREATE INDEX "Search by Type" ON "digimon"("type");

-- CreateIndex
CREATE INDEX "Search by Attribute" ON "digimon"("attribute");

-- CreateIndex
CREATE INDEX "Search by Evolution Type" ON "digievolutions"("evolution_type");

-- CreateIndex
CREATE UNIQUE INDEX "digievolutions_digimon_after_evolution_type_key" ON "digievolutions"("digimon", "after", "evolution_type");

-- CreateIndex
CREATE UNIQUE INDEX "signature_key_key" ON "signature"("key");

-- AddForeignKey
ALTER TABLE "digimon" ADD CONSTRAINT "digimon_level_fkey" FOREIGN KEY ("level") REFERENCES "level"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digimon" ADD CONSTRAINT "digimon_type_fkey" FOREIGN KEY ("type") REFERENCES "type"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digimon" ADD CONSTRAINT "digimon_attribute_fkey" FOREIGN KEY ("attribute") REFERENCES "attribute"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digievolutions" ADD CONSTRAINT "digievolutions_digimon_fkey" FOREIGN KEY ("digimon") REFERENCES "digimon"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digievolutions" ADD CONSTRAINT "digievolutions_after_fkey" FOREIGN KEY ("after") REFERENCES "digimon"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "digievolutions" ADD CONSTRAINT "digievolutions_evolution_type_fkey" FOREIGN KEY ("evolution_type") REFERENCES "evolution_type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
