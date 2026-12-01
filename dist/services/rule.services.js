import { Rule } from "../entities/rule.entity.js";
export class RuleService {
    dataSource;
    ruleRepository;
    constructor(dataSource) {
        this.dataSource = dataSource;
        this.ruleRepository = this.dataSource.getRepository(Rule);
    }
    // Create Rule
    async createRuleService(data) {
        const rule = this.ruleRepository.create(data);
        return await this.ruleRepository.save(rule);
    }
    // Update Rule
    async updateRuleService(id, data) {
        const rule = await this.ruleRepository.findOne({
            where: { id },
        });
        if (!rule) {
            return null;
        }
        Object.assign(rule, data);
        return await this.ruleRepository.save(rule);
    }
    // Get All Rules
    async getRuleDetailsService() {
        return await this.ruleRepository.find({
            order: {
                createdAt: "DESC",
            },
        });
    }
}
