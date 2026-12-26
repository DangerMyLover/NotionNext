import Tok12Special from '@/themes/landing/components/Tok12Special'
import { siteConfig } from '@/lib/config'
import BLOG from '@/blog.config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { DynamicLayout } from '@/themes/theme'

// 专项服务。页面由代码提供，不需要在 Notion 里另建 Page。
// post 只用来生成标题、简介和分享信息，并交给 landing 主题的 LayoutSlug 显示正文。
export default function SpecialPage (props) {
  const theme = siteConfig('THEME', BLOG.THEME, props.NOTION_CONFIG)
  if (theme !== 'landing') return <Tok12Special booking='/booking' planning='/planning' fees='/fees' follow='/followUp' />
  return <DynamicLayout theme={theme} layoutName='LayoutSlug' {...props} />
}

export async function getStaticProps ({ locale }) {
  const props = await fetchGlobalAllData({ from: 'tok12-special', locale })
  delete props.allPages
  props.post = {
    id: 'tok12-special',
    title: '专项服务',
    slug: 'special',
    type: 'Page',
    status: 'Published',
    summary: '',
    tags: []
  }
  return {
    props,
    revalidate: process.env.EXPORT
      ? undefined
      : siteConfig('NEXT_REVALIDATE_SECOND', BLOG.NEXT_REVALIDATE_SECOND, props.NOTION_CONFIG)
  }
}
