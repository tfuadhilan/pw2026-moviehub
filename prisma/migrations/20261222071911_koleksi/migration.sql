-- CreateTable
CREATE TABLE "Koleksi" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "deskripsi" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Koleksi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KoleksiFilm" (
    "koleksiId" INTEGER NOT NULL,
    "filmId" INTEGER NOT NULL,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "KoleksiFilm_pkey" PRIMARY KEY ("koleksiId","filmId")
);

-- CreateIndex
CREATE UNIQUE INDEX "Koleksi_slug_key" ON "Koleksi"("slug");

-- CreateIndex
CREATE INDEX "KoleksiFilm_filmId_idx" ON "KoleksiFilm"("filmId");

-- AddForeignKey
ALTER TABLE "KoleksiFilm" ADD CONSTRAINT "KoleksiFilm_koleksiId_fkey" FOREIGN KEY ("koleksiId") REFERENCES "Koleksi"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "KoleksiFilm" ADD CONSTRAINT "KoleksiFilm_filmId_fkey" FOREIGN KEY ("filmId") REFERENCES "Film"("id") ON DELETE CASCADE ON UPDATE CASCADE;
