import { db } from '../config/db'
import { IUser } from '../types/user.type'

export const create = async (user: IUser) => {
    return await db.collection('user').add({
        ...user,
        status: 1,
        deleteStatus: 0,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime()
    })
}

export const update = async (_id: string, user: IUser) => {
    return await db.collection('user').doc(_id).update({
        ...user,
        updateTime: new Date().getTime()
    })
}

export const find = async (search: any) => {
    const result = await db.collection('user')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .get()
    return result?.data?.[0]
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('user')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .count()
    const listResult = await db.collection('user')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .orderBy('createTime', 'desc')
    .skip((current - 1) * pageSize)
    .limit(pageSize)
    .field({
        username: true,
        roleId: true,
        trueName: true,
        status: true,
        createTime: true,
        percent: true
    })
    .get()
    return {
        total: totalResult?.total,
        data: listResult?.data
    }
}

export const allList = async (where: any) => {
    const result = await db.collection('user')
    .where({
        ...where,
        deleteStatus: 0
    })
    .field({
        username: true,
        roleId: true,
        trueName: true,
        status: true,
        createTime: true,
        percent: true
    })
    .get()
    return result?.data
}