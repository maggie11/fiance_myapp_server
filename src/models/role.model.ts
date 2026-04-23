import { db } from '../config/db'
import { IRole } from '../types/role.type'

export const create = async (role: IRole) => {
    return await db.collection('role').add({
        ...role,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime(),
        deleteStatus: 0
    })
}

export const update = async (_id: string, role: IRole) => {
    return await db.collection('role').doc(_id).update({
        ...role,
        updateTime: new Date().getTime()
    })
}

export const find = async (_id: string) => {
    const result = await db.collection('role').doc(_id).get()
    return result?.data?.[0]
}

export const list = async () => {
    const where: any = {
        deleteStatus: 0
    }
    const result = await db.collection('role')
    .where(where)
    .orderBy('createTime', 'desc')
    .get()
    return result?.data
}