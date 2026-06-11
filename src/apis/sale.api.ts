import { SaleService } from "../services/sale.service";
import { ICreateSaleParams, ISaleListParams, ISaleStatisticsParams, IUpdateSaleParams } from "../types/sale.type";
import res from '../config/response'
import { InjectUserInfo } from "../decorators/InjectUserInfo";
import { CheckAuth } from "../decorators/CheckAuth";
import { Log } from "../decorators/Log";
import { find } from "../models/sale.model";

const saleService = new SaleService()

export class SaleApi {
    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async createSale(context: any, params: ICreateSaleParams) {
        const result = await saleService.createSale(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async updateSale(context: any, params: IUpdateSaleParams) {
        const result = await saleService.updateSale(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    async mySaleList(context: any, params: ISaleListParams) {
        const result = await saleService.mySaleList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth('allSaleList')
    async saleList(context: any, params: ISaleListParams) {
        const result = await saleService.saleList(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async confirmSale(context: any, params: { _id: string }) {
        const { _id } = params
        const sale = await find({ _id })
        if(sale?.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await saleService.confirmSale(context, _id)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async completeSale(context: any, params: { _id: string }) {
        const { _id } = params
        const sale = await find({ _id })
        if(sale?.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await saleService.completeSale(context, _id)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth()
    @Log()
    async loseSale(context: any, params: { _id: string }) {
        const { _id } = params
        const sale = await find({ _id })
        if(sale?.userId !== context.user._id) {
            return res.error({ code: 0, message: '无法操作他人创建的信息' })
        }
        const result = await saleService.loseSale(context, _id)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth('totalStatistics')
    async saleStatistics(context: any, params: ISaleStatisticsParams) {
        const result = await saleService.saleStatistics(context, params)
        return res.success(result)
    }

    @InjectUserInfo()
    @CheckAuth('totalStatistics')
    async userSaleStatistics(context: any, params: ISaleStatisticsParams) {
        const result = await saleService.userSaleStatistics(context, params)
        return res.success(result)
    }
}