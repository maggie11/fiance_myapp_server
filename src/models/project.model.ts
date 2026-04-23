import { db, _ } from '../config/db'
import { IProject } from '../types/project.type'

export const create = async (project: IProject) => {
    return await db.collection('project').add({
        ...project,
        isReturn: 0,
        isSend: 0,
        status: 0,
        deleteStatus: 0,
        returnAmount: 0,
        createTime: new Date().getTime(),
        updateTime: new Date().getTime()
    })
}

export const update = async (_id: string, project: IProject) => {
    return await db.collection('project').doc(_id).update({
        ...project,
        updateTime: new Date().getTime()
    })
}

export const find = async (search: any) => {
    const result = await db.collection('project')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .get()
    return result?.data?.[0]
}

export const list = async (current: number, pageSize: number, search: any) => {
    const totalResult = await db.collection('project')
    .where({
        ...search,
        deleteStatus: 0,
    })
    .count()
    const listResult = await db.collection('project')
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
    .lookup({
        from: 'income',
        localField: '_id',
        foreignField: 'projectId',
        as: 'incomeList'
    })
    .lookup({
        from: 'cost',
        localField: '_id',
        foreignField: 'projectId',
        as: 'costList'
    })
    .end()
    return {
        total: totalResult?.total,
        data: listResult?.data
    }
}

export const allList = async (where: any) => {
    const result = await db.collection('project')
    .where(where)
    .get()
    return result?.data
}

export const sum = async (search: any, SumBy: string | number, groupBy?: string) => {
    const result = await db.collection('project')
    .aggregate()
    .match({
        ...search,
        activityDate: _.gte(new Date(new Date().getFullYear(), 0, 1, 0, 0, 0, 0).getTime()),
        deleteStatus: 0,
    })
    .group({
        _id: groupBy || null,
        total: _.aggregate.sum(SumBy)
    })
    .end()
    return result?.data?.[0]?.total || 0
}

export const group = async (search: any) => {
    const result = await db.collection('project')
    .aggregate()
    .match({
        ...search,
        activityDate: _.gte(new Date(new Date().getFullYear(), 0, 1, 0, 0, 0, 0).getTime()),
        deleteStatus: 0
    })
    .lookup({
        from: 'income',
        localField: '_id',
        foreignField: 'projectId',
        as: 'incomeList'
    })
    .end()
    return result?.data
}