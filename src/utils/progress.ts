import type { ProgressOptions } from '../types/types';
import chalk from 'chalk';
import cliProgress from 'cli-progress';

/**
 * Classe para gerenciar e exibir o progresso da operação
 */
export class ProgressTracker {
  private bar: cliProgress.SingleBar;
  private total: number;
  private current: number = 0;
  private errors: number = 0;
  private options: ProgressOptions;
  private startTime: number = 0;

  constructor(total: number, options: Partial<ProgressOptions> = {}) {
    this.total = total;
    this.options = {
      showSpinner: true,
      showETA: true,
      showErrors: true,
      ...options,
    };
    
    this.bar = new cliProgress.SingleBar({
      format: this.createFormat(),
      clearOnComplete: false,
      hideCursor: true,
    }, cliProgress.Presets.shades_classic);
  }

  private createFormat(): string {
    const parts = [`${chalk.cyan('{bar}')} {percentage}% | {value}/{total}`];
    
    if (this.options.showETA) {
      parts.push(chalk.yellow('ETA: {eta_formatted}'));
    }
    
    if (this.options.showErrors) {
      parts.push(chalk.red('Erros: {errors}'));
    }
    
    return parts.join(' | ');
  }

  start(): void {
    this.startTime = Date.now();
    this.bar.start(this.total, 0, {
      errors: 0,
    });
  }

  increment(): void {
    this.current++;
    this.bar.increment({ errors: this.errors });
  }

  addError(): void {
    this.errors++;
    this.bar.update(this.current, { errors: this.errors });
  }

  stop(): void {
    this.bar.stop();
    
    const elapsed = ((Date.now() - this.startTime) / 1000).toFixed(2);
    const itemsPerSecond = (this.total / (Date.now() - this.startTime) * 1000).toFixed(2);
    
    console.log(`\n${chalk.green('✅')} Processamento concluído em ${chalk.yellow(elapsed)}s (${chalk.blue(itemsPerSecond)} itens/s)`);
    
    if (this.errors > 0) {
      console.log(`${chalk.red('⚠️')} ${this.errors} erros encontrados durante o processamento.`);
    }
  }

  /**
   * Helper para executar uma tarefa com progresso
   */
  static async runWithProgress<T>(
    items: T[], 
    processItem: (item: T, index: number) => Promise<void>,
    options?: Partial<ProgressOptions>
  ): Promise<void> {
    const progress = new ProgressTracker(items.length, options);
    progress.start();
    
    const promises = items.map(async (item, index) => {
      try {
        await processItem(item, index);
        progress.increment();
      } catch (error) {
        progress.addError();
        console.error(`\n${chalk.red('❌')} Erro no item ${index}:`, error);
      }
    });
    
    await Promise.all(promises);
    progress.stop();
  }
}
