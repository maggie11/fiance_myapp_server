import { db } from '../config/db'
import { ILog } from '../types/log.type'

export const create = async (log: ILog) => {
    return await db.collection('log').add({
        ...log,
        createTime: new Date().getTime(),
    })
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('log')
    .where(search)
    .count()
    const listResult = await db.collection('log')
    .aggregate()
    .match(search)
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