-- CreateEnum
CREATE TYPE "StatusFilm" AS ENUM ('DRAFT', 'TERBIT');

-- CreateTable
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Film" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER,
    "judul" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "sinopsis" TEXT NOT NULL,
    "tahun" INTEGER NOT NULL,
    "durasiMenit" INTEGER NOT NULL,
    "ratingTmdb" DOUBLE PRECISION,
    "posterUrl" TEXT,
    "posterPath" TEXT,
    "backdropUrl" TEXT,
    "trailerKey" TEXT,
    "status" "StatusFilm" NOT NULL DEFAULT 'DRAFT',
    "genreId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Film_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pemeran" (
    "id" SERIAL NOT NULL,
    "tmdbId" INTEGER,
    "nama" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "fotoUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Pemeran_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Peran" (
    "filmId" INTEGER NOT NULL,
    "pemeranId" INTEGER NOT NULL,
    "karakter" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Peran_pkey" PRIMARY KEY ("filmId","pemeranId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Genre_nama_key" ON "Genre"("nama");

-- CreateIndex
CREATE UNIQUE INDEX "Genre_slug_key" ON "Genre"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Film_tmdbId_key" ON "Film"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "Film_slug_key" ON "Film"("slug");

-- CreateIndex
CREATE INDEX "Film_genreId_idx" ON "Film"("genreId");

-- CreateIndex
CREATE UNIQUE INDEX "Pemeran_tmdbId_key" ON "Pemeran"("tmdbId");

-- CreateIndex
CREATE UNIQUE INDEX "Pemeran_slug_key" ON "Pemeran"("slug");

-- AddForeignKey
ALTER TABLE "Film" ADD CONSTRAINT "Film_genreId_fkey" FOREIGN KEY ("genreId") REFERENCES "Genre"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Peran" ADD CONSTRAINT "Peran_filmId_fkey" FOREIGN KEY ("filmId") REFERENCES "Film"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Peran" ADD CONSTRAINT "Peran_pemeranId_fkey" FOREIGN KEY ("pemeranId") REFERENCES "Pemeran"("id") ON DELETE CASCADE ON UPDATE CASCADE;
