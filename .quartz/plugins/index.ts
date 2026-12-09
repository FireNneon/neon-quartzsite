import { componentRegistry } from "../../quartz/components/registry"

export type { ExcalidrawData, ExcalidrawElement, ExcalidrawPageOptions } from "./@quartz-community/obsidian-plugin-excalidraw"
export type { CreatedModifiedDateOptions } from "@quartz-community/created-modified-date"
export type { SyntaxHighlightingOptions } from "@quartz-community/syntax-highlighting"
export type { ObsidianFlavoredMarkdownOptions } from "@quartz-community/obsidian-flavored-markdown"
export type { GfmOptions } from "@quartz-community/github-flavored-markdown"
export type { TableOfContentsTransformerOptions, TocEntry } from "@quartz-community/table-of-contents"
export type { DescriptionOptions } from "@quartz-community/description"
export type { Args, LatexOptions } from "@quartz-community/latex"
export type { CitationsOptions } from "@quartz-community/citations"
export type { OxHugoOptions } from "@quartz-community/ox-hugo"
export type { RoamOptions } from "@quartz-community/roam"
export type { CommunityTheme, ConvertStats, ConvertThemeInput, ConvertThemeResult, ResolvedTheme, SourceOptions, StyleSettingsExport, ThemeOptions } from "@quartz-themes/core"
export type { ShadowContentIndexEntry, ShadowIndexBlob, ShadowIndexFile, EncryptedPageComponentOptions, EncryptedContentIndexOptions, EncryptedPagesOptions } from "@quartz-community/encrypted-pages"
export type { StackedPagesComponentOptions, StackedPagesOptions } from "@quartz-community/stacked-pages"
export type { ShortPermalinkOptions, ShortPermalinksOptions } from "@quartz-community/short-permalinks"
export type { ImageOptions, SocialImageFileData, SocialImageOptions, UserOpts } from "@quartz-community/og-image"
export type { CanvasBackgroundStyle, CanvasColor, CanvasData, CanvasEdge, CanvasEnd, CanvasFileNode, CanvasGroupNode, CanvasLinkNode, CanvasNode, CanvasSide, CanvasTextNode, CanvasPageOptions } from "@quartz-community/canvas-page"
export type { ContentPageOptions, ContentBodyOptions } from "@quartz-community/content-page"
export type { FolderPageOptions } from "@quartz-community/folder-page"
export type { TagPageOptions } from "@quartz-community/tag-page"
export type { ExplorerOptions, SortDirection, SortKey, SortOption, SortRule } from "@quartz-community/explorer"
export type { D3Config, GraphOptions } from "@quartz-community/graph"
export type { SearchField, SearchOptions } from "@quartz-community/search"
export type { BacklinksOptions } from "@quartz-community/backlinks"
export type { ContentMetaOptions } from "@quartz-community/content-meta"
export type { BreadcrumbOptions } from "@quartz-community/breadcrumbs"
export type { CommentsOptions } from "@quartz-community/comments"
export type { FooterOptions } from "@quartz-community/footer"
export type { RecentNotesOptions } from "@quartz-community/recent-notes"
export type { BasesEntry, BasesView, FilterNode, GroupBy, PropertyConfig, SortDirection, SummaryType, ViewRenderer, ViewRendererProps, ViewTypeRegistration, BasesData, BasesPageOptions } from "@quartz-community/bases-page"
export type { NotePropertiesComponentOptions, NotePropertiesOptions } from "@quartz-community/note-properties"
export { ExcalidrawFrame } from "./@quartz-community/obsidian-plugin-excalidraw"
export { tokenClassifierTransformer } from "@quartz-community/syntax-highlighting"
export { parseStyleSettings, resolveStyleSettings, QuartzTheme, QuartzThemes, convertObsidianCss, convertTheme, getRegistry, quartzThemes, resolveIcon, resolveSnippet, resolveTheme, slugify, transformer } from "@quartz-themes/core"
export { SHADOW_INDEX_VERSION, decrypt, encryptAesGcm } from "@quartz-community/encrypted-pages"
export { shortPermalinkId } from "@quartz-community/short-permalinks"
export { CustomOgImagesEmitterName } from "@quartz-community/og-image"
export { CanvasFrame } from "@quartz-community/canvas-page"
export { ContentMeta } from "@quartz-community/content-meta"
export { filterListedPages, isFolderPageSlug, isTagPageSlug, resolveDefaultDateType, withResolvedDateType } from "@quartz-community/recent-notes"
export { registerCustomViews, viewRegistry, compile, evaluate, evaluateFilter, resolvePropertyValue } from "@quartz-community/bases-page"
import { ExcalidrawBody as __quartzPlugin0_ExcalidrawBody, ExcalidrawPage as __quartzPlugin0_ExcalidrawPage } from "./@quartz-community/obsidian-plugin-excalidraw"
import { CreatedModifiedDate as __quartzPlugin1_CreatedModifiedDate } from "@quartz-community/created-modified-date"
import { SyntaxHighlighting as __quartzPlugin2_SyntaxHighlighting } from "@quartz-community/syntax-highlighting"
import { ObsidianFlavoredMarkdown as __quartzPlugin3_ObsidianFlavoredMarkdown } from "@quartz-community/obsidian-flavored-markdown"
import { GitHubFlavoredMarkdown as __quartzPlugin4_GitHubFlavoredMarkdown } from "@quartz-community/github-flavored-markdown"
import { TableOfContents as __quartzPlugin5_TableOfContents, TableOfContentsTransformer as __quartzPlugin5_TableOfContentsTransformer } from "@quartz-community/table-of-contents"
import { Description as __quartzPlugin6_Description } from "@quartz-community/description"
import { Latex as __quartzPlugin7_Latex } from "@quartz-community/latex"
import { Citations as __quartzPlugin8_Citations } from "@quartz-community/citations"
import { OxHugoFlavouredMarkdown as __quartzPlugin9_OxHugoFlavouredMarkdown } from "@quartz-community/ox-hugo"
import { RoamFlavoredMarkdown as __quartzPlugin10_RoamFlavoredMarkdown } from "@quartz-community/roam"
import { ExplicitPublish as __quartzPlugin11_ExplicitPublish } from "@quartz-community/explicit-publish"
import { UnlistedPages as __quartzPlugin12_UnlistedPages } from "@quartz-community/unlisted-pages"
import { EncryptedPage as __quartzPlugin13_EncryptedPage, EncryptedContentIndex as __quartzPlugin13_EncryptedContentIndex, EncryptedPages as __quartzPlugin13_EncryptedPages } from "@quartz-community/encrypted-pages"
import { StackedPages as __quartzPlugin14_StackedPages } from "@quartz-community/stacked-pages"
import { AliasRedirects as __quartzPlugin15_AliasRedirects } from "@quartz-community/alias-redirects"
import { ShortPermalink as __quartzPlugin16_ShortPermalink, ShortPermalinks as __quartzPlugin16_ShortPermalinks, ShortPermalinksCheck as __quartzPlugin16_ShortPermalinksCheck } from "@quartz-community/short-permalinks"
import { Favicon as __quartzPlugin17_Favicon } from "@quartz-community/favicon"
import { CustomOgImages as __quartzPlugin18_CustomOgImages } from "@quartz-community/og-image"
import { CNAME as __quartzPlugin19_CNAME } from "@quartz-community/cname"
import { CanvasBody as __quartzPlugin20_CanvasBody, CanvasPage as __quartzPlugin20_CanvasPage } from "@quartz-community/canvas-page"
import { ContentBody as __quartzPlugin21_ContentBody, ContentPage as __quartzPlugin21_ContentPage } from "@quartz-community/content-page"
import { FolderPage as __quartzPlugin22_FolderPage, FolderContent as __quartzPlugin22_FolderContent } from "@quartz-community/folder-page"
import { TagPage as __quartzPlugin23_TagPage, TagContent as __quartzPlugin23_TagContent } from "@quartz-community/tag-page"
import { Explorer as __quartzPlugin24_Explorer } from "@quartz-community/explorer"
import { Graph as __quartzPlugin25_Graph } from "@quartz-community/graph"
import { Search as __quartzPlugin26_Search } from "@quartz-community/search"
import { Backlinks as __quartzPlugin27_Backlinks } from "@quartz-community/backlinks"
import { ArticleTitle as __quartzPlugin28_ArticleTitle } from "@quartz-community/article-title"
import { TagList as __quartzPlugin29_TagList } from "@quartz-community/tag-list"
import { PageTitle as __quartzPlugin30_PageTitle } from "@quartz-community/page-title"
import { Darkmode as __quartzPlugin31_Darkmode } from "@quartz-community/darkmode"
import { ReaderMode as __quartzPlugin32_ReaderMode } from "@quartz-community/reader-mode"
import { Breadcrumbs as __quartzPlugin33_Breadcrumbs } from "@quartz-community/breadcrumbs"
import { Comments as __quartzPlugin34_Comments } from "@quartz-community/comments"
import { Footer as __quartzPlugin35_Footer } from "@quartz-community/footer"
import { RecentNotes as __quartzPlugin36_RecentNotes } from "@quartz-community/recent-notes"
import { Spacer as __quartzPlugin37_Spacer } from "@quartz-community/spacer"
import { BasesBody as __quartzPlugin38_BasesBody, BasesPage as __quartzPlugin38_BasesPage, BasesTransformer as __quartzPlugin38_BasesTransformer } from "@quartz-community/bases-page"
import { NotePropertiesComponent as __quartzPlugin39_NotePropertiesComponent, NoteProperties as __quartzPlugin39_NoteProperties } from "@quartz-community/note-properties"

type AnyFn = (...args: unknown[]) => unknown
export const plugins: Record<string, Record<string, AnyFn>> = {
  "quartz-community__obsidian-plugin-excalidraw": {
    ExcalidrawBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/obsidian-plugin-excalidraw", args[0] as Record<string, unknown>); return (__quartzPlugin0_ExcalidrawBody as unknown as AnyFn)(...args) },
    ExcalidrawPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/obsidian-plugin-excalidraw", args[0] as Record<string, unknown>); return (__quartzPlugin0_ExcalidrawPage as unknown as AnyFn)(...args) },
  },
  "quartz-community__created-modified-date": {
    CreatedModifiedDate: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/created-modified-date", args[0] as Record<string, unknown>); return (__quartzPlugin1_CreatedModifiedDate as unknown as AnyFn)(...args) },
  },
  "quartz-community__syntax-highlighting": {
    SyntaxHighlighting: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/syntax-highlighting", args[0] as Record<string, unknown>); return (__quartzPlugin2_SyntaxHighlighting as unknown as AnyFn)(...args) },
  },
  "quartz-community__obsidian-flavored-markdown": {
    ObsidianFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/obsidian-flavored-markdown", args[0] as Record<string, unknown>); return (__quartzPlugin3_ObsidianFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "quartz-community__github-flavored-markdown": {
    GitHubFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/github-flavored-markdown", args[0] as Record<string, unknown>); return (__quartzPlugin4_GitHubFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "quartz-community__table-of-contents": {
    TableOfContents: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/table-of-contents", args[0] as Record<string, unknown>); return (__quartzPlugin5_TableOfContents as unknown as AnyFn)(...args) },
    TableOfContentsTransformer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/table-of-contents", args[0] as Record<string, unknown>); return (__quartzPlugin5_TableOfContentsTransformer as unknown as AnyFn)(...args) },
  },
  "quartz-community__description": {
    Description: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/description", args[0] as Record<string, unknown>); return (__quartzPlugin6_Description as unknown as AnyFn)(...args) },
  },
  "quartz-community__latex": {
    Latex: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/latex", args[0] as Record<string, unknown>); return (__quartzPlugin7_Latex as unknown as AnyFn)(...args) },
  },
  "quartz-community__citations": {
    Citations: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/citations", args[0] as Record<string, unknown>); return (__quartzPlugin8_Citations as unknown as AnyFn)(...args) },
  },
  "quartz-community__ox-hugo": {
    OxHugoFlavouredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/ox-hugo", args[0] as Record<string, unknown>); return (__quartzPlugin9_OxHugoFlavouredMarkdown as unknown as AnyFn)(...args) },
  },
  "quartz-community__roam": {
    RoamFlavoredMarkdown: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/roam", args[0] as Record<string, unknown>); return (__quartzPlugin10_RoamFlavoredMarkdown as unknown as AnyFn)(...args) },
  },
  "quartz-community__explicit-publish": {
    ExplicitPublish: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/explicit-publish", args[0] as Record<string, unknown>); return (__quartzPlugin11_ExplicitPublish as unknown as AnyFn)(...args) },
  },
  "quartz-community__unlisted-pages": {
    UnlistedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/unlisted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin12_UnlistedPages as unknown as AnyFn)(...args) },
  },
  "quartz-community__encrypted-pages": {
    EncryptedPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin13_EncryptedPage as unknown as AnyFn)(...args) },
    EncryptedContentIndex: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin13_EncryptedContentIndex as unknown as AnyFn)(...args) },
    EncryptedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/encrypted-pages", args[0] as Record<string, unknown>); return (__quartzPlugin13_EncryptedPages as unknown as AnyFn)(...args) },
  },
  "quartz-community__stacked-pages": {
    StackedPages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/stacked-pages", args[0] as Record<string, unknown>); return (__quartzPlugin14_StackedPages as unknown as AnyFn)(...args) },
  },
  "quartz-community__alias-redirects": {
    AliasRedirects: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/alias-redirects", args[0] as Record<string, unknown>); return (__quartzPlugin15_AliasRedirects as unknown as AnyFn)(...args) },
  },
  "quartz-community__short-permalinks": {
    ShortPermalink: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/short-permalinks", args[0] as Record<string, unknown>); return (__quartzPlugin16_ShortPermalink as unknown as AnyFn)(...args) },
    ShortPermalinks: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/short-permalinks", args[0] as Record<string, unknown>); return (__quartzPlugin16_ShortPermalinks as unknown as AnyFn)(...args) },
    ShortPermalinksCheck: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/short-permalinks", args[0] as Record<string, unknown>); return (__quartzPlugin16_ShortPermalinksCheck as unknown as AnyFn)(...args) },
  },
  "quartz-community__favicon": {
    Favicon: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/favicon", args[0] as Record<string, unknown>); return (__quartzPlugin17_Favicon as unknown as AnyFn)(...args) },
  },
  "quartz-community__og-image": {
    CustomOgImages: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/og-image", args[0] as Record<string, unknown>); return (__quartzPlugin18_CustomOgImages as unknown as AnyFn)(...args) },
  },
  "quartz-community__cname": {
    CNAME: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/cname", args[0] as Record<string, unknown>); return (__quartzPlugin19_CNAME as unknown as AnyFn)(...args) },
  },
  "quartz-community__canvas-page": {
    CanvasBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/canvas-page", args[0] as Record<string, unknown>); return (__quartzPlugin20_CanvasBody as unknown as AnyFn)(...args) },
    CanvasPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/canvas-page", args[0] as Record<string, unknown>); return (__quartzPlugin20_CanvasPage as unknown as AnyFn)(...args) },
  },
  "quartz-community__content-page": {
    ContentBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/content-page", args[0] as Record<string, unknown>); return (__quartzPlugin21_ContentBody as unknown as AnyFn)(...args) },
    ContentPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/content-page", args[0] as Record<string, unknown>); return (__quartzPlugin21_ContentPage as unknown as AnyFn)(...args) },
  },
  "quartz-community__folder-page": {
    FolderPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/folder-page", args[0] as Record<string, unknown>); return (__quartzPlugin22_FolderPage as unknown as AnyFn)(...args) },
    FolderContent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/folder-page", args[0] as Record<string, unknown>); return (__quartzPlugin22_FolderContent as unknown as AnyFn)(...args) },
  },
  "quartz-community__tag-page": {
    TagPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/tag-page", args[0] as Record<string, unknown>); return (__quartzPlugin23_TagPage as unknown as AnyFn)(...args) },
    TagContent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/tag-page", args[0] as Record<string, unknown>); return (__quartzPlugin23_TagContent as unknown as AnyFn)(...args) },
  },
  "quartz-community__explorer": {
    Explorer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/explorer", args[0] as Record<string, unknown>); return (__quartzPlugin24_Explorer as unknown as AnyFn)(...args) },
  },
  "quartz-community__graph": {
    Graph: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/graph", args[0] as Record<string, unknown>); return (__quartzPlugin25_Graph as unknown as AnyFn)(...args) },
  },
  "quartz-community__search": {
    Search: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/search", args[0] as Record<string, unknown>); return (__quartzPlugin26_Search as unknown as AnyFn)(...args) },
  },
  "quartz-community__backlinks": {
    Backlinks: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/backlinks", args[0] as Record<string, unknown>); return (__quartzPlugin27_Backlinks as unknown as AnyFn)(...args) },
  },
  "quartz-community__article-title": {
    ArticleTitle: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/article-title", args[0] as Record<string, unknown>); return (__quartzPlugin28_ArticleTitle as unknown as AnyFn)(...args) },
  },
  "quartz-community__tag-list": {
    TagList: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/tag-list", args[0] as Record<string, unknown>); return (__quartzPlugin29_TagList as unknown as AnyFn)(...args) },
  },
  "quartz-community__page-title": {
    PageTitle: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/page-title", args[0] as Record<string, unknown>); return (__quartzPlugin30_PageTitle as unknown as AnyFn)(...args) },
  },
  "quartz-community__darkmode": {
    Darkmode: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/darkmode", args[0] as Record<string, unknown>); return (__quartzPlugin31_Darkmode as unknown as AnyFn)(...args) },
  },
  "quartz-community__reader-mode": {
    ReaderMode: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/reader-mode", args[0] as Record<string, unknown>); return (__quartzPlugin32_ReaderMode as unknown as AnyFn)(...args) },
  },
  "quartz-community__breadcrumbs": {
    Breadcrumbs: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/breadcrumbs", args[0] as Record<string, unknown>); return (__quartzPlugin33_Breadcrumbs as unknown as AnyFn)(...args) },
  },
  "quartz-community__comments": {
    Comments: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/comments", args[0] as Record<string, unknown>); return (__quartzPlugin34_Comments as unknown as AnyFn)(...args) },
  },
  "quartz-community__footer": {
    Footer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/footer", args[0] as Record<string, unknown>); return (__quartzPlugin35_Footer as unknown as AnyFn)(...args) },
  },
  "quartz-community__recent-notes": {
    RecentNotes: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/recent-notes", args[0] as Record<string, unknown>); return (__quartzPlugin36_RecentNotes as unknown as AnyFn)(...args) },
  },
  "quartz-community__spacer": {
    Spacer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/spacer", args[0] as Record<string, unknown>); return (__quartzPlugin37_Spacer as unknown as AnyFn)(...args) },
  },
  "quartz-community__bases-page": {
    BasesBody: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin38_BasesBody as unknown as AnyFn)(...args) },
    BasesPage: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin38_BasesPage as unknown as AnyFn)(...args) },
    BasesTransformer: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/bases-page", args[0] as Record<string, unknown>); return (__quartzPlugin38_BasesTransformer as unknown as AnyFn)(...args) },
  },
  "quartz-community__note-properties": {
    NotePropertiesComponent: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/note-properties", args[0] as Record<string, unknown>); return (__quartzPlugin39_NotePropertiesComponent as unknown as AnyFn)(...args) },
    NoteProperties: (...args: unknown[]) => { componentRegistry.setOptionOverrides("@quartz-community/note-properties", args[0] as Record<string, unknown>); return (__quartzPlugin39_NoteProperties as unknown as AnyFn)(...args) },
  },
}

export const ExcalidrawBody = plugins["quartz-community__obsidian-plugin-excalidraw"].ExcalidrawBody as unknown as typeof __quartzPlugin0_ExcalidrawBody
export const ExcalidrawPage = plugins["quartz-community__obsidian-plugin-excalidraw"].ExcalidrawPage as unknown as typeof __quartzPlugin0_ExcalidrawPage
export const CreatedModifiedDate = plugins["quartz-community__created-modified-date"].CreatedModifiedDate as unknown as typeof __quartzPlugin1_CreatedModifiedDate
export const SyntaxHighlighting = plugins["quartz-community__syntax-highlighting"].SyntaxHighlighting as unknown as typeof __quartzPlugin2_SyntaxHighlighting
export const ObsidianFlavoredMarkdown = plugins["quartz-community__obsidian-flavored-markdown"].ObsidianFlavoredMarkdown as unknown as typeof __quartzPlugin3_ObsidianFlavoredMarkdown
export const GitHubFlavoredMarkdown = plugins["quartz-community__github-flavored-markdown"].GitHubFlavoredMarkdown as unknown as typeof __quartzPlugin4_GitHubFlavoredMarkdown
export const TableOfContents = plugins["quartz-community__table-of-contents"].TableOfContents as unknown as typeof __quartzPlugin5_TableOfContents
export const TableOfContentsTransformer = plugins["quartz-community__table-of-contents"].TableOfContentsTransformer as unknown as typeof __quartzPlugin5_TableOfContentsTransformer
export const Description = plugins["quartz-community__description"].Description as unknown as typeof __quartzPlugin6_Description
export const Latex = plugins["quartz-community__latex"].Latex as unknown as typeof __quartzPlugin7_Latex
export const Citations = plugins["quartz-community__citations"].Citations as unknown as typeof __quartzPlugin8_Citations
export const OxHugoFlavouredMarkdown = plugins["quartz-community__ox-hugo"].OxHugoFlavouredMarkdown as unknown as typeof __quartzPlugin9_OxHugoFlavouredMarkdown
export const RoamFlavoredMarkdown = plugins["quartz-community__roam"].RoamFlavoredMarkdown as unknown as typeof __quartzPlugin10_RoamFlavoredMarkdown
export const ExplicitPublish = plugins["quartz-community__explicit-publish"].ExplicitPublish as unknown as typeof __quartzPlugin11_ExplicitPublish
export const UnlistedPages = plugins["quartz-community__unlisted-pages"].UnlistedPages as unknown as typeof __quartzPlugin12_UnlistedPages
export const EncryptedPage = plugins["quartz-community__encrypted-pages"].EncryptedPage as unknown as typeof __quartzPlugin13_EncryptedPage
export const EncryptedContentIndex = plugins["quartz-community__encrypted-pages"].EncryptedContentIndex as unknown as typeof __quartzPlugin13_EncryptedContentIndex
export const EncryptedPages = plugins["quartz-community__encrypted-pages"].EncryptedPages as unknown as typeof __quartzPlugin13_EncryptedPages
export const StackedPages = plugins["quartz-community__stacked-pages"].StackedPages as unknown as typeof __quartzPlugin14_StackedPages
export const AliasRedirects = plugins["quartz-community__alias-redirects"].AliasRedirects as unknown as typeof __quartzPlugin15_AliasRedirects
export const ShortPermalink = plugins["quartz-community__short-permalinks"].ShortPermalink as unknown as typeof __quartzPlugin16_ShortPermalink
export const ShortPermalinks = plugins["quartz-community__short-permalinks"].ShortPermalinks as unknown as typeof __quartzPlugin16_ShortPermalinks
export const ShortPermalinksCheck = plugins["quartz-community__short-permalinks"].ShortPermalinksCheck as unknown as typeof __quartzPlugin16_ShortPermalinksCheck
export const Favicon = plugins["quartz-community__favicon"].Favicon as unknown as typeof __quartzPlugin17_Favicon
export const CustomOgImages = plugins["quartz-community__og-image"].CustomOgImages as unknown as typeof __quartzPlugin18_CustomOgImages
export const CNAME = plugins["quartz-community__cname"].CNAME as unknown as typeof __quartzPlugin19_CNAME
export const CanvasBody = plugins["quartz-community__canvas-page"].CanvasBody as unknown as typeof __quartzPlugin20_CanvasBody
export const CanvasPage = plugins["quartz-community__canvas-page"].CanvasPage as unknown as typeof __quartzPlugin20_CanvasPage
export const ContentBody = plugins["quartz-community__content-page"].ContentBody as unknown as typeof __quartzPlugin21_ContentBody
export const ContentPage = plugins["quartz-community__content-page"].ContentPage as unknown as typeof __quartzPlugin21_ContentPage
export const FolderPage = plugins["quartz-community__folder-page"].FolderPage as unknown as typeof __quartzPlugin22_FolderPage
export const FolderContent = plugins["quartz-community__folder-page"].FolderContent as unknown as typeof __quartzPlugin22_FolderContent
export const TagPage = plugins["quartz-community__tag-page"].TagPage as unknown as typeof __quartzPlugin23_TagPage
export const TagContent = plugins["quartz-community__tag-page"].TagContent as unknown as typeof __quartzPlugin23_TagContent
export const Explorer = plugins["quartz-community__explorer"].Explorer as unknown as typeof __quartzPlugin24_Explorer
export const Graph = plugins["quartz-community__graph"].Graph as unknown as typeof __quartzPlugin25_Graph
export const Search = plugins["quartz-community__search"].Search as unknown as typeof __quartzPlugin26_Search
export const Backlinks = plugins["quartz-community__backlinks"].Backlinks as unknown as typeof __quartzPlugin27_Backlinks
export const ArticleTitle = plugins["quartz-community__article-title"].ArticleTitle as unknown as typeof __quartzPlugin28_ArticleTitle
export const TagList = plugins["quartz-community__tag-list"].TagList as unknown as typeof __quartzPlugin29_TagList
export const PageTitle = plugins["quartz-community__page-title"].PageTitle as unknown as typeof __quartzPlugin30_PageTitle
export const Darkmode = plugins["quartz-community__darkmode"].Darkmode as unknown as typeof __quartzPlugin31_Darkmode
export const ReaderMode = plugins["quartz-community__reader-mode"].ReaderMode as unknown as typeof __quartzPlugin32_ReaderMode
export const Breadcrumbs = plugins["quartz-community__breadcrumbs"].Breadcrumbs as unknown as typeof __quartzPlugin33_Breadcrumbs
export const Comments = plugins["quartz-community__comments"].Comments as unknown as typeof __quartzPlugin34_Comments
export const Footer = plugins["quartz-community__footer"].Footer as unknown as typeof __quartzPlugin35_Footer
export const RecentNotes = plugins["quartz-community__recent-notes"].RecentNotes as unknown as typeof __quartzPlugin36_RecentNotes
export const Spacer = plugins["quartz-community__spacer"].Spacer as unknown as typeof __quartzPlugin37_Spacer
export const BasesBody = plugins["quartz-community__bases-page"].BasesBody as unknown as typeof __quartzPlugin38_BasesBody
export const BasesPage = plugins["quartz-community__bases-page"].BasesPage as unknown as typeof __quartzPlugin38_BasesPage
export const BasesTransformer = plugins["quartz-community__bases-page"].BasesTransformer as unknown as typeof __quartzPlugin38_BasesTransformer
export const NotePropertiesComponent = plugins["quartz-community__note-properties"].NotePropertiesComponent as unknown as typeof __quartzPlugin39_NotePropertiesComponent
export const NoteProperties = plugins["quartz-community__note-properties"].NoteProperties as unknown as typeof __quartzPlugin39_NoteProperties
