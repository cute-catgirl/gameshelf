// zxcvbn.ts
import { ZxcvbnFactory } from '@zxcvbn-ts/core'
import type { OptionsType } from '@zxcvbn-ts/core'
import * as zxcvbnCommonPackage from '@zxcvbn-ts/language-common'
import * as zxcvbnEnPackage from '@zxcvbn-ts/language-en'

const options: OptionsType = {
  translations: zxcvbnEnPackage.translations,
  graphs: zxcvbnCommonPackage.adjacencyGraphs,
  dictionary: {
    ...zxcvbnCommonPackage.dictionary,
    ...zxcvbnEnPackage.dictionary,
    // words that belong to your application, e.g. its name
    userInputs: ['gameshelf', 'shelf', 'gamer', 'game'],
  },
  useLevenshteinDistance: true,
}

export const zxcvbn = new ZxcvbnFactory(options)
