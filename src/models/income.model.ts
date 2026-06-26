import { db, _ } from '../config/db'
import { IIncome } from '../types/income.type'

export const create = async (income: IIncome) => {
    return await db.collection('income').add({
        ...income,
        isReturn: 0,
        status: 0,
        deleteStatus: 0,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime()
    })
}

export const update = async (search: any, income: IIncome) => {
    return await db.collection('income')
    .where(search)
    .update({
        ...income,
        updateTime: new Date().getTime()
    })
}

export const find = async (search: any) => {
    const result = await db.collection('income')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .get()
    return result?.data?.[0]
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('income')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .count()
    const listResult = await db.collection('income')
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
    const result = await db.collection('income')
    .where(search)
    .count()
    return result?.total
}

export const sum = async (search: any, groupBy?: string) => {
    const result = await db.collection('income')
    .aggregate()
    .match({
        ...search,
        deleteStatus: 0,
    })
    .group({
        _id: groupBy || '$projectId',
        total: _.aggregate.sum('$ticketAmount')
    })
    .end()
    return result?.data?.[0]?.total || 0
}

export const totalList = async () => {
    const result = await db.collection('income')
    .aggregate()
    .match({
        status: 2,
        deleteStatus: 0
    })
    .group({
        _id: '$title',
        uniqueProducts: _.aggregate.addToSet('$taxNo')
    })
    .end()
    return result
}