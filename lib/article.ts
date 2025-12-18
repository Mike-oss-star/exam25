'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { tasksTable } from '@/db/schema' // ta table
import { eq } from 'drizzle-orm'




export async function getReservations() {
  return await db.select().from(tasksTable)
}


export async function getReservation(id: number) {
    const articles = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.id, id))

    return articles[0] ?? null
}

export async function createReservation(form: FormData) {
    
    await db.insert(tasksTable).values({
        name:String(form.get('name')),
        phone:String(form.get('phone')),
        number:String(form.get('number')),
        time:String(form.get('time')),
    })

    redirect((await headers()).get('referer') ?? '/')
}

export async function editReservation(form: FormData) {
    const id = Number(form.get('id'))

    const articles = await db
    .select()
    .from(tasksTable)
    .where(eq(tasksTable.id, id))

    const article = articles[0]

    if (!article) {
    throw new Error('Article introuvable')
    }

    await db
    .update(tasksTable)
    .set({
        name:String(form.get('name')),
        phone:String(form.get('phone')),
        number:String(form.get('number')),
        time:String(form.get('time')),
    })
    .where(eq(tasksTable.id, id))

    redirect((await headers()).get('referer') ?? '/')
}


export async function deleteReservation(form: FormData) {
  const id = Number(form.get('id'))

  if (Number.isNaN(id)) {
    throw new Error('ID invalide')
  }

  await db
    .delete(tasksTable)
    .where(eq(tasksTable.id, id))

  redirect((await headers()).get('referer') ?? '/')
}

