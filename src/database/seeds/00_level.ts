import { Knex } from 'knex';

export async function seed(knex: Knex): Promise<void> {
  await knex('level').insert([
    { title: 'Baby' },
    { title: 'In-Training' },
    { title: 'Rookie' },
    { title: 'Champion' },
    { title: 'Ultimate' },
    { title: 'Mega' },
    { title: 'Armor' },
  ]);
}