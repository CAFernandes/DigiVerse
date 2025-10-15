import { Knex } from 'knex';

export async function up(knex: Knex) {
  return await knex.schema.createTable('digievolutions', (table) => {
    table.increments('id').primary();
    table.integer('digimon')
      .notNullable()
      .references('id')
      .inTable('digimon')
      .onDelete('CASCADE');
    table.integer('after')
      .nullable()
      .references('id')
      .inTable('digimon')
      .onDelete('CASCADE');
    table.unique(['digimon', 'after']);
  });
}

export async function down(knex: Knex) {
  return knex.schema.dropTable('digievolutions');
}


/******** Digi-Evolution **********
* (id)            INTEGER PRIMARY *
* (digimon)       INTERGER        *
* (digievolution) INTERGER        *
**********************************/