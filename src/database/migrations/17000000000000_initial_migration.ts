import { ForeignKey, MigrationInterface, QueryRunner, Table, TableForeignKey } from "typeorm";

export class InitialMigration_1700000000000 implements MigrationInterface {
  public async up (queryRunner: QueryRunner):Promise<void> {
    // Auth
    await queryRunner.createTable(
      new Table({
        name: "auth",
        columns: [
          {
            name: "id",
            type: "integer",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment"
          },
          {
            name: "createdAT",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "updatedAT",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "username",
            type: "varchar"
          },
          {
            name: "email",
            type: "varchar"
          },
          {
            name: "password",
            type: "varchar"
          },
          {
            name: "otp",
            type: "varchar"
          },
          {
            name: "otpTime",
            type: "bigint"
          },
          {
            name: "role",
            type: "enum",
            enum: ["user", "admin", "superadmin"]
          }
        ]
      }),
      true
    )

    // =============== Article ================
    await queryRunner.createTable(
      new Table({
        name: "article",
        columns: [
          {
            name: "id",
            type: "integer",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment"
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "now()" 
          },
          {
            name: "title",
            type: "varchar"
          },
          {
            name: "content",
            type: "varchar"
          },
          {
            name: "title",
            type: "varchar"
          },
          {
            name: "backgroundImage",
            type: "varchar",
            isNullable: true
          },
          {
            name: "deletedAt",
            type: "timestamp",
            isNullable: true
          },
          {
            name: "user_id",
            type: "integer"
          },
        ]
      }),
      true
    )

    await queryRunner.createTable(
      new Table({
        name: "article",
        columns: [
          {
            name: "id",
            type: "integer",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment"
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "now()" 
          },
          {
            name: "name",
            type: "varchar"
          },
          {
            name: "user_id",
            type: "integer"
          },
        ],
      }),
      true,
    )

    await queryRunner.createTable(
      new Table({
        name: "tag",
        columns: [
          {
            name: "id",
            type: "integer",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment"
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "now()" 
          },
          {
            name: "name",
            type: "varchar",
            isUnique: true
          },
          {
            name: "user_id",
            type: "integer",
            isNullable: false
          },
        ]
      }),
      true
    )

    await queryRunner.createTable(
      new Table({
        name: "article_image",
        columns: [
          {
            name: "id",
            type: "integer",
            isPrimary: true,
            isGenerated: true,
            generationStrategy: "increment"
          },
          {
            name: "createdAt",
            type: "timestamp",
            default: "now()"
          },
          {
            name: "updatedAt",
            type: "timestamp",
            default: "now()" 
          },
          {
            name: "url",
            type: "varchar",
            length: "500",
          },
          {
            name: "sortorder",
            type: "integer",
          },
          {
            name: "article_id",
            type: "integer",
            isNullable: true
          }
        ]
      }),
      true
    )

    await queryRunner.createTable(
      new Table({
        name: "tag_id",
        columns: [
          {
            name: "article_id_1",
            type: "integer",
            isPrimary: true,
          },
          {
            name: "tag_id_1",
            type: "integer",
            isPrimary: true
          },
        ],
      }),
      true
    )

    // ================= FOREIGN KEYS =================

    // article.user.id -> auth.id
    await queryRunner.createForeignKey(
      "article",
      new TableForeignKey({
        columnNames: ["user_id"],
        referencedTableName: "auth",
        referencedColumnNames: ["id"],
        onDelete: "SET NULL", 
      }),
    )

    // tag.user_id -> auth.id
    await queryRunner.createForeignKey(
      "tag",
      new TableForeignKey({
        columnNames: ["user_id"],
        referencedTableName: "auth",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE", 
      }),
    )

    // article_image.article.id -> article.id
    await queryRunner.createForeignKey(
      "article_image",
      new TableForeignKey({
        columnNames: ["user_id"],
        referencedTableName: "auth",
        referencedColumnNames: ["id"],
        onDelete: "SET NULL", 
      }),
    )

    // tag_id junction table foreign keys
    await queryRunner.createForeignKey(
      "tag_id",
      new TableForeignKey({
        columnNames: ["article_id_1"],
        referencedTableName: "article",
        referencedColumnNames: ["id"],
        onDelete: "SET NULL", 
      }),
    )

    await queryRunner.createForeignKey(
      "tag_id",
      new TableForeignKey({
        columnNames: ["tag_id_1"],
        referencedTableName: "tag",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE", 
      }),
    )
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // Junction table
    await queryRunner.dropTable("tag_id", true)
    
    // Drop foreign keys before dropping tables
    const articleImageTable = await queryRunner.getTable("article_image")
    if (articleImageTable) {
      for (const fk of articleImageTable.foreignKeys) {
        await queryRunner.dropForeignKey("article_image", fk)
      }
    }

    await queryRunner.dropTable("article_image", true)

    const tagTable = await queryRunner.getTable("tag")
    if (tagTable) {
      for (const fk of tagTable.foreignKeys) {
        await queryRunner.dropForeignKey("tag", fk)
      }
    }
    await queryRunner.dropTable("tag", true)

    const article_table = await queryRunner.getTable("article")
    if (article_table) {
      for (const fk of article_table.foreignKeys) {
        await queryRunner.dropForeignKey("article", fk)
      }
    }
    await queryRunner.dropTable("article", true)

    await queryRunner.dropTable("auth", true)
  }
}