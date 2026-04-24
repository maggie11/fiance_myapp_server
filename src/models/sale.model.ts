import { db, _ } from '../config/db'
import { ISale } from '../types/sale.type'

export const create = async (sale: ISale) => {
    return await db.collection('sale').add({
        ...sale,
        status: 0,
        deleteStatus: 0,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime()
    })
}

export const update = async (search: any, sale: ISale) => {
    return await db.collection('sale')
    .where(search)
    .update({
        ...sale,
        updateTime: new Date().getTime()
    })
}

export const find = async (search: any) => {
    const result = await db.collection('sale')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .get()
    return result?.data?.[0]
    
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('sale')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .count()
    const listResult = await db.collection('sale')
    .aggregate()
    .match({
        ...search,
        deleteStatus: 0,
    })
    .sort({
        createTime: -1
    })
    .skip((current - 1) * pageSize)
    .limit(pageSize)
    .lookup({
        from: 'user',
        localField: 'userId',
        foreignField: '_id',
        as: 'userList'
    })
    .end()
    return {
        total: totalResult?.total,
        data: listResult?.data
    }
}