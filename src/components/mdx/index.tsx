import React from 'react'
import AeoAnswer from './AeoAnswer'
import PullQuote from './PullQuote'
import { Note, Tip, Important, Warning, Caution } from './Admonitions'
import ArticleImage from './ArticleImage'

const TableWrapper = ({ children }: { children?: React.ReactNode }) => (
  <div className="w-full overflow-x-auto">
    <table>{children}</table>
  </div>
)

export const mdxComponents = {
  AeoAnswer,
  ArticleImage,
  PullQuote,
  Note,
  Tip,
  Important,
  Warning,
  Caution,
  table: TableWrapper,
}
