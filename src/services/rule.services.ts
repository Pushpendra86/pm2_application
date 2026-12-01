
import { DataSource, Repository } from "typeorm";
import { Rule } from "../entities/rule.entity.js";

export class RuleService {
  private ruleRepository: Repository<Rule>;

  constructor(private readonly dataSource: DataSource) {
    this.ruleRepository = this.dataSource.getRepository(Rule);
  }

  // Create Rule
  async createRuleService(data: Partial<Rule>): Promise<Rule> {
    const rule = this.ruleRepository.create(data);

    return await this.ruleRepository.save(rule);
  }

  // Update Rule
  async updateRuleService(
    id: string,
    data: Partial<Rule>
  ): Promise<Rule | null> {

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
  async getRuleDetailsService(): Promise<Rule[]> {
    return await this.ruleRepository.find({
      order: {
        createdAt: "DESC",
      },
    });
  }
}
