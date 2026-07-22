import { create, update, list, find as findCost, totalList } from '../models/cost.model'
import { RegExp, _ } from '../config/db'
import { allList as allUserList, find } from '../models/user.model'
import { allList as allProjectList } from '../models/project.model';
import { ICheckCostParams, ICostListParams, ICreateCostParams, ISubmitCostLincenseParams, IUpdateCostParams } from '../types/cost.type';

export class CostService {
    async createCost(context: any, params: ICreateCostParams) {
        return await create({
            ...params,
            userId: context.user._id
        }) 
    }

    async updateCost(context: any, params: IUpdateCostParams) {
        const { _id, ...rest } = params
        return await update({
            _id,
            status: { $in: [0, 3] }
        }, {
            ...rest,
            status: 0,
        })
    }

    async deleteCost(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: { $in: [0, 3] },
            deleteStatus: 0
        }, {
            deleteStatus: 1
        })
    }

    async submitCost(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: 0,
        }, { status: 1 })
    }

    async withdrawCost(context: any, params: { _id: string }) {
        const { _id } = params
        return await update({
            _id,
            status: 2,
        }, { status: 1 })
    }

    async costList(context: any, params: ICostListParams) {
        const { current, pageSize, name, type, company, trueName, status, projectName, projectId } = params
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
            name: name ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            type: type ? +type : undefined,
            company: company ? new RegExp({ regexp: company, options: 'i' }) : undefined,
            status: status ? +status : (projectId ? undefined : { $in: [1, 2, 3] }),
            projectId,
            ...search,
        })
    }

    async checkCost(context: any, params: ICheckCostParams) {
        const { _id, isPass = 1, ...rest } = params
        const cost = await findCost({ _id })
        return await update({
            _id,
            status: 1,
        }, {
            ...rest,
            status: isPass === 0 ? 3 : 2,
            checkUserId: context.user._id,
            paid: 0,
            unPaid: isPass === 1 ? cost.truePay : undefined
        })
    }

    async submitCostLincense(context: any, params: ISubmitCostLincenseParams) {
        const { _id, lincense, paid } = params
        return await update({
            _id,
            status: 2
        }, {
            lincense,
            paid: _.inc(paid),
            unPaid: _.inc(-1 * paid)
        })
    }

    async costCompanyList(context: any) {
        return await totalList()
    }
}