import { ICreateSaleParams, ISaleListParams, IUpdateSaleParams } from '../types/sale.type';
import { create, update, list, find } from '../models/sale.model'
import { allList as allUserList } from '../models/user.model'
import { RegExp } from '../config/db'

export class SaleService {
    async createSale(context: any, params: ICreateSaleParams) {
        return await create({
            ...params,
            userId: context.user._id
        })
    }

    async updateSale(context: any, params: IUpdateSaleParams) {
        const { _id, ...rest } = params
        return await update({ _id }, rest)
    }

    async saleList(context: any, params: ISaleListParams) {
        const { current, pageSize, name, trueName, customName, type, level, status } = params
        const search: any = {}
        if (trueName) {
            const list = await allUserList({ trueName: new RegExp({ regexp: trueName, options: 'i' }) })
            search.userId = { $in: list?.map(v => v._id) || [] }
        }
        return await list(current, pageSize, {
            ...search,
            name: name ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            customName: customName ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            status: status ? +status : undefined,
            type: type ? +type : undefined,
            level: level ? +level : undefined
        })
    }

    async mySaleList(context: any, params: ISaleListParams) {
        const { current, pageSize, name, trueName, customName, type, level, status } = params
        const search: any = {}
        if (trueName) {
            const list = await allUserList({ trueName: new RegExp({ regexp: trueName, options: 'i' }) })
            search.userId = { $in: list?.map(v => v._id) || [] }
        }
        return await list(current, pageSize, {
            ...search,
            name: name ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            customName: customName ? new RegExp({ regexp: name, options: 'i' }) : undefined,
            status: status ? +status : undefined,
            type: type ? +type : undefined,
            level: level ? +level : undefined,
            userId: context.user._id
        })
    }

    async confirmSale(context: any, _id: string) {
        return await update({ _id, status: 0 }, { status: 1 })
    }

    async completeSale(context: any, _id: string) {
        return await update({ _id, status: 1 }, { status: 2 })
    }

    async loseSale(context: any, _id: string) {
        return await update({ _id, status: { $in: [0, 1] } }, { status: 3 })
    }
}