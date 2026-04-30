import { find, create, update, list, sum, group } from '../models/project.model'
import { find as findUser } from '../models/user.model'
import { ICreateProjectParams, IUpdateProjectParams, IProjectListParams, ISubmitContractDocParams, ISubmitSettlementDocParams } from '../types/project.type'
import { sum as costSum } from '../models/cost.model'
import { sum as incomeSum } from '../models/income.model'
import { RegExp, _ } from '../config/db'
import { round } from '../config/utils'

export class ProjectService {
    async createProject(context: any, params: ICreateProjectParams) {
        return await create({
            ...params,
            userId: context.user._id
        })
    }

    async updateProject(context: any, params: IUpdateProjectParams) {
        const { _id, ...rest } = params
        return await update(_id, rest)
    }

    async deleteProject(context: any, params: { _id: string }) {
        const { _id } = params
        return await update(_id, { deleteStatus: 1 })
    }

    async finishProject(context: any, params: any) {
        const { _id, ...rest } = params
        return await update(_id, rest)
    }

    async projectDetail(context: any, params: { _id: string }) {
        const project = await find(params)
        const user = await findUser({ _id: project.userId })
        return {
            ...project,
            trueName: user?.trueName,
            percent: user?.percent,
        }
    }

    async projectList(context: any, params: IProjectListParams) {
        const { current, pageSize, name, status, isReturn, isSend } = params
        return await list(current, pageSize, {
            name: name ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            status: status ? +status : undefined,
            isReturn: isReturn ? +isReturn : undefined,
            isSend: isSend ? +isSend : undefined
        })
    }

    async myProjectList(context: any, params: IProjectListParams) {
        const { current, pageSize, name, status, isReturn, isSend } = params
        return await list(current, pageSize, {
            name: name ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            status: status ? +status : undefined,
            isReturn: isReturn ? +isReturn : undefined,
            isSend: isSend ? +isSend : undefined,
            $or: [
                { userId: context.user._id },
                { relateUserIds: context.user._id }
            ],
        })
    }

    async submitContractDoc(context: any, params: ISubmitContractDocParams) {
        const { _id, contractDoc } = params
        return await update(_id, { contractDoc })
    } 

    async submitSettlementDoc(context: any, params: ISubmitSettlementDocParams) {
        const { _id, settlementDoc } = params
        return await update(_id, { settlementDoc })
    }

    async projectStatistics(context: any, params: { _id: string }) {
        const { _id } = params
        const costValue = await costSum({
            projectId: _id,
            type: { $in: [1, 2, 4] },
            status: 2
        })
        const incomeValue = await incomeSum({
            projectId: _id,
            status: 2
        })
        return {
            costValue,
            profit: round(incomeValue - costValue),
        }
    }

    async totalStatistics(context: any) {
        const yearSettlementAmount = await sum({
            status: 1,
        }, '$settlement')
        const yearCostAmount = await sum({
            status: 1,
        }, '$costAmount')
        const yearProfit = await sum({
            status: 1
        }, '$profit')
        const yearNetProfit = await sum({
            status: 1
        }, '$netProfit')
        const yearReturnProjectList = await group({
            status: 1,
        })
        const yearProjectCount = await sum({
            status: 1
        }, 1)
        const yearProjectReturnAmount = await sum({
            status: 1,
        }, '$returnAmount')

        return {
            yearSettlementAmount,
            yearCostAmount,
            yearProfit,
            yearNetProfit,
            yearReturnProjectCount: yearReturnProjectList.reduce((acc: any, curr: any)=> {
                if(curr?.incomeList?.every((v: any) => v.isReturn === 1)) {
                    return acc + 1
                }
                return acc
            }, 0),
            yearProjectCount,
            yearProjectReturnAmount
        }
    }
}