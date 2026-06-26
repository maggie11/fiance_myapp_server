import { create, update, list, totalList } from '../models/income.model'
import { ICheckIncomeParams, ICreateIncomeParams, IIncomeListParams, ISubmitIncomeTicketParams, IUpdateIncomeParams } from '../types/income.type';
import { RegExp } from '../config/db'
import { allList as allUserList } from '../models/user.model'
import { allList as allProjectList } from '../models/project.model';

export class IncomeService {
    async createIncome(context: any, params: ICreateIncomeParams) {
        return await create({
            ...params,
            userId: context.user._id
        })
    }

    async updateIncome(context: any, params: IUpdateIncomeParams) {
        const { _id, ...rest } = params
        return await update({
            _id,
            status: { $in: [0, 3] }
        }, {
            ...rest,
            status: 0,
        })
    }

    async deleteIncome(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: { $in: [0, 3] },
            deleteStatus: 0
        }, {
            deleteStatus: 1
        })
    }

    async submitIncome(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: 0,
        }, { status: 1 })
    }

    async incomeList(context: any, params: IIncomeListParams) {
        const { current, pageSize, title, taxNo, content, status, isReturn, trueName, projectName, projectId } = params
        const search: any = {}
        if (trueName) {
            const list = await allUserList({ trueName: new RegExp({ regexp: trueName, options: 'i' }) })
            search.userId = { $in: list?.map(v => v._id) || [] }
        }
        if (projectName) {
            const list = await allProjectList({ name: new RegExp({ regexp: projectName, options: 'i' }) })
            search.projectId = { $in: list?.map(v => v._id) || [] }
        }
        return await list(current, pageSize, {
            title: title ? new RegExp({ regexp: title, options: 'i' }) : undefined,
            taxNo: taxNo ? new RegExp({ regexp: taxNo, options: 'i' }) : undefined,
            content: content ? new RegExp({ regexp: content, options: 'i' }) : undefined,
            status: status ? +status : (projectId ? undefined : { $in: [1, 2, 3] }),
            isReturn: isReturn ? +isReturn : undefined,
            projectId,
            ...search,
        })
    }

    async checkIncome(context: any, params: ICheckIncomeParams) {
        const { _id, isPass = 1, ...rest } = params
        return await update({
            _id,
            status: 1,
        }, {
            ...rest,
            status: isPass === 0 ? 3 : 2,
            checkUserId: context.user._id
        })
    }

    async confirmReturnIncome(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: 2,
            isReturn: 0
        }, {
            isReturn: 1,
            returnTime: new Date().getTime()
        })
    }

    async submitIncomeTicket(context: any, params: ISubmitIncomeTicketParams) {
        const { _id, ticket } = params
        return await update({
            _id,
            status: 2
        }, {
            ticket
        })
    }

    async incomeTitleList(context: any) {
        return await totalList()
    }
}