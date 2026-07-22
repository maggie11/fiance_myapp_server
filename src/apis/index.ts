import { UserApi } from './user.api'
import { RoleApi } from './role.api'
import { LogApi } from './log.api'
import { ProjectApi } from './project.api'
import { IncomeApi } from './income.api'
import { CostApi } from './cost.api'
import { PettyCashApi } from './pettyCash.api'
import { SaleApi } from './sale.api'

const user = new UserApi()
const role = new RoleApi()
const log = new LogApi()
const project = new ProjectApi()
const income = new IncomeApi()
const cost = new CostApi()
const pettyCash = new PettyCashApi()
const sale = new SaleApi()

export default {
    login: user.login,
    getUserInfo: user.getUserInfo,

    // 商机管理
    createSale: sale.createSale,
    updateSale: sale.updateSale,
    confirmSale: sale.confirmSale,
    completeSale: sale.completeSale,
    loseSale: sale.loseSale,
    mySaleList: sale.mySaleList,
    saleList: sale.saleList,
    saleStatistics: sale.saleStatistics,
    userSaleStatistics: sale.userSaleStatistics, 

    // 项目管理
    createProject: project.createProject,
    updateProject: project.updateProject,
    projectList: project.projectList,
    projectDetail: project.projectDetail,
    finishProject: project.finishProject,
    deleteProject: project.deleteProject,
    myProjectList: project.myProjectList,
    submitSettlementDoc: project.submitSettlementDoc,
    submitContractDoc: project.submitContractDoc,
    projectStatistics: project.projectStatistics,
    totalStatistics: project.totalStatistics,

    // 收入管理
    createIncome: income.createIncome,
    updateIncome: income.updateIncome,
    incomeList: income.incomeList,
    submitIncome: income.submitIncome,
    checkIncome: income.checkIncome,
    confirmReturnIncome: income.confirmReturnIncome,
    submitIncomeTicket: income.submitIncomeTicket,
    deleteIncome: income.deleteIncome,
    incomeTitleList: income.incomeTitleList,

    // 成本管理
    createCost: cost.createCost,
    updateCost: cost.updateCost,
    costList: cost.costList,
    submitCost: cost.submitCost,
    checkCost: cost.checkCost,
    submitCostLincense: cost.submitCostLincense,
    deleteCost: cost.deleteCost,
    costCompanyList: cost.costCompanyList,
    withdrawCost: cost.withdrawCost,

    // 备用金管理
    createPettyCash: pettyCash.createPettyCash,
    updatePettyCash: pettyCash.updatePettyCash,
    pettyCashList: pettyCash.pettyCashList,
    submitPettyCash: pettyCash.submitPettyCash,
    checkPettyCash: pettyCash.checkPettyCash,
    submitPettyCashLincenseByGet: pettyCash.submitPettyCashLincenseByGet,
    submitPettyCashLincenseByReturn: pettyCash.submitPettyCashLincenseByReturn,
    deletePettyCash: pettyCash.deletePettyCash, 

    // 账号管理
    createUser: user.createUser,
    updateUser: user.updateUser,
    userList: user.userList,
    switchUser: user.switchUser,
    resetPassword: user.resetPassword,
    updatePassword: user.updatePassword,
    allUserList: user.allUserList,

    // 角色管理
    createRole: role.createRole,
    updateRole: role.updateRole,
    authRole: role.authRole,
    roleList: role.roleList,

    // 日志
    logList: log.logList,
}