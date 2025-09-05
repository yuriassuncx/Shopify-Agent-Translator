import { FileCache } from './fileCache';
import { config } from '../config';
import path from 'path';

const CACHE_PATH = path.resolve(`./cache/${config.language}.json`);

// Exporta uma instância de cache pronta para uso
export const translationCache = new FileCache<string>(CACHE_PATH);
