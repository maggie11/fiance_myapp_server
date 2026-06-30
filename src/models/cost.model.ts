import { db, _ } from '../config/db'
import { ICost } from '../types/cost.type'

export const create = async (cost: ICost) => {
    return await db.collection('cost').add({
        ...cost,
        status: 0,
        deleteStatus: 0,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime()
    })
}

export const update = async (search: any, cost: ICost) => {
    return await db.collection('cost')
    .where(search)
    .update({
        ...cost,
        updateTime: new Date().getTime()
    })
}

export const find = async (search: any) => {
    const result = await db.collection('cost')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .get()
    return result?.data?.[0]
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('cost')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .count()
    const listResult = await db.collection('cost')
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
        from: 'project',
        localField: 'projectId',
        foreignField: '_id',
        as: 'projectList'
    })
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

export const count = async (search: any) => {
    const result = await db.collection('cost')
    .where(search)
    .count()
    return result?.total
}

export const sum = async (search: any, groupBy?: string) => {
    const result = await db.collection('cost')
    .aggregate()
    .match({
        ...search,
        deleteStatus: 0,
    })
    .group({
        _id: groupBy || '$projectId',
        total: _.aggregate.sum('$truePay')
    })
    .end()
    return result?.data?.[0]?.total || 0
}

export const totalList = async () => {
    const result = await db.collection('cost')
    .aggregate()
    .match({
        type: { $in: [1, 2] },
        status: 2,
        deleteStatus: 0
    })
    .group({
        _id: '$company',
        receiveNo: _.aggregate.addToSet('$receiveNo'),
        receiveName: _.aggregate.addToSet('$receiveName'),
        deposit: _.aggregate.addToSet('$deposit')
    })
    .end()
    return result
}