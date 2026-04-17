/*
  Warnings:

  - You are about to drop the column `name` on the `Contact` table. All the data in the column will be lost.
  - Added the required column `civilite` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `disponibilites` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nom` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `objetDemande` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `prenom` to the `Contact` table without a default value. This is not possible if the table is not empty.
  - Added the required column `telephone` to the `Contact` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Contact" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "civilite" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telephone" TEXT NOT NULL,
    "objetDemande" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "disponibilites" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Contact" ("createdAt", "email", "id", "message") SELECT "createdAt", "email", "id", "message" FROM "Contact";
DROP TABLE "Contact";
ALTER TABLE "new_Contact" RENAME TO "Contact";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
