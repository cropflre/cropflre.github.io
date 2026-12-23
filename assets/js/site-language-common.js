/* Shared labels and dynamic message formats for the five website locales. */
window.NOWEN_SITE_COMMON = (() => {
  const keys = [
    '快速上手','笔记与知识管理','笔记、编辑器与知识管理','效率与 AI','协作、权限与发布','多端、部署与离线',
    '多端、部署与数据','数据、安全与恢复','迁移、排障与开放能力','书库与内容管理','阅读体验','AI、多端与协议','部署、运维与排障',
    '阅读','漫画与小说','影音','书签','NOWEN 书签','知识库、每日记录、任务、AI、协作与自托管工作台。',
    '知识库、每日记录、任务、AI、协作、多端与 NAS 自托管工作台。','高性能自托管漫画与小说管理阅读平台，支持 NAS、AI、OPDS 与多端阅读。',
    '面向 NAS 与个人服务器的轻量漫画 / 小说管理阅读平台。','私人家庭影音中心。教程结构已预留。','书签、导航与系统入口。教程结构已预留。'
  ];
  const values = {
    en: [
      'Getting started','Notes & knowledge management','Notes, editing & knowledge management','Productivity & AI','Collaboration, access & publishing','Clients, deployment & offline',
      'Clients, deployment & data','Data, security & recovery','Migration, troubleshooting & integrations','Library & content management','Reading experience','AI, clients & protocols','Deployment, operations & troubleshooting',
      'Reading','Comics & novels','Media','Bookmarks','NOWEN Bookmarks','A self-hosted knowledge base, journal, task manager, AI and collaboration workspace.',
      'Knowledge base, daily notes, tasks, AI, collaboration, cross-device access and self-hosting on NAS.','A self-hosted comics and novels platform with NAS, AI, OPDS and multiple clients.',
      'A lightweight comics and novels library for NAS and personal servers.','Personal home media center. Guides are coming.','Bookmarks, navigation and system shortcuts. Guides are coming.'
    ],
    'zh-TW': [
      '快速上手','筆記與知識管理','筆記、編輯器與知識管理','效率與 AI','協作、權限與發佈','跨裝置、部署與離線',
      '跨裝置、部署與資料','資料、安全與復原','遷移、疑難排解與開放能力','書庫與內容管理','閱讀體驗','AI、跨裝置與協定','部署、維運與疑難排解',
      '閱讀','漫畫與小說','影音','書籤','NOWEN 書籤','知識庫、每日記錄、任務、AI、協作與自託管工作台。',
      '知識庫、每日記錄、任務、AI、協作、跨裝置與 NAS 自託管工作台。','高效能自託管漫畫與小說管理閱讀平台，支援 NAS、AI、OPDS 與跨裝置閱讀。',
      '面向 NAS 與個人伺服器的輕量漫畫／小說管理閱讀平台。','個人家庭影音中心，教學即將推出。','書籤、導覽與系統入口，教學即將推出。'
    ],
    ja: [
      'はじめに','ノートとナレッジ管理','ノート・エディター・ナレッジ管理','生産性と AI','コラボレーション・権限・公開','マルチデバイス・導入・オフライン',
      'マルチデバイス・導入・データ','データ・セキュリティ・復元','移行・トラブルシューティング・連携','ライブラリとコンテンツ管理','読書体験','AI・クライアント・プロトコル','導入・運用・トラブルシューティング',
      '読書','漫画と小説','映像・音楽','ブックマーク','NOWEN Bookmarks','ナレッジベース、日々の記録、タスク、AI、共同作業を備えたセルフホスト型ワークスペース。',
      'ナレッジベース、日々の記録、タスク、AI、共同作業、マルチデバイス、NAS セルフホスト対応。','NAS、AI、OPDS、マルチデバイス読書に対応した高性能なセルフホスト型漫画・小説管理プラットフォーム。',
      'NAS や個人サーバー向けの軽量な漫画・小説管理プラットフォーム。','家庭向けプライベートメディアセンター。ガイドは準備中です。','ブックマーク、ナビゲーション、システムへのショートカット。ガイドは準備中です。'
    ],
    ko: [
      '빠른 시작','노트 및 지식 관리','노트·편집기·지식 관리','생산성 및 AI','협업·권한·공개','멀티 디바이스·배포·오프라인',
      '멀티 디바이스·배포·데이터','데이터·보안·복구','마이그레이션·문제 해결·연동','서재 및 콘텐츠 관리','독서 환경','AI·클라이언트·프로토콜','배포·운영·문제 해결',
      '독서','만화 및 소설','미디어','북마크','NOWEN Bookmarks','지식 베이스, 일상 기록, 작업, AI 및 협업을 지원하는 셀프 호스팅 작업 공간.',
      '지식 베이스, 일상 기록, 작업, AI, 협업, 멀티 디바이스 및 NAS 셀프 호스팅 작업 공간.','NAS, AI, OPDS 및 여러 기기에서의 독서를 지원하는 고성능 셀프 호스팅 만화·소설 관리 플랫폼.',
      'NAS 및 개인 서버용 가벼운 만화·소설 관리 플랫폼.','개인 홈 미디어 센터. 가이드는 준비 중입니다.','북마크, 탐색 및 시스템 바로가기. 가이드는 준비 중입니다.'
    ]
  };
  const formats = {
    en: {
      language:'Language',fallback:'This guide is currently available in Chinese. The original text and commands are preserved.',backupQuery:'backup',
      latest:'Latest stable release {value}',version:'Version: {value}',compose:'Compose configuration for {value}',zip:'GitHub ZIP version: {value}',
      release:'View {value} release ↗',published:'{value} published guides',count:'{value} guides',reading:'{value} min read',minutes:'{value} min',
      updated:'Updated {value}',guidesTitle:'{value} guides · NOWEN Help Center',guides:'{value} guides',help:'{value} Help Center',screenshot:'{value} screenshot',
      group:'Follow WeChat or join QQ group {value}',unavailable:'{value} · Not available in this release',r2:'· R2 download',github:'GitHub fallback ↗'
    },
    'zh-TW': {
      language:'網站語言',fallback:'此教學目前提供簡體中文原文，原文與操作指令均完整保留。',backupQuery:'備份',
      latest:'最新正式版 {value}',version:'適用版本：{value}',compose:'使用正式版 {value} 的 Compose 設定',zip:'GitHub ZIP 版本：{value}',
      release:'查看 {value} 正式 Release ↗',published:'{value} 篇教學已上線',count:'{value} 篇',reading:'閱讀約 {value} 分鐘',minutes:'{value} 分鐘',
      updated:'更新於 {value}',guidesTitle:'{value} 使用教學 · NOWEN 說明中心',guides:'{value} 使用教學',help:'{value} 說明中心',screenshot:'{value} 介面截圖',
      group:'也可關注微信公眾號或加入 QQ 群 {value}',unavailable:'{value} · 目前正式版未提供安裝套件',r2:'· R2 下載',github:'GitHub 原站備援 ↗'
    },
    ja: {
      language:'表示言語',fallback:'このガイドの本文は現在、中国語（簡体字）で提供されています。原文と操作コマンドはそのまま掲載しています。',backupQuery:'バックアップ',
      latest:'最新の正式版 {value}',version:'対象バージョン：{value}',compose:'正式版 {value} の Compose 設定',zip:'GitHub ZIP バージョン：{value}',
      release:'{value} のリリースを見る ↗',published:'公開済みガイド {value} 件',count:'{value} 件',reading:'読了の目安：約 {value} 分',minutes:'{value} 分',
      updated:'更新日：{value}',guidesTitle:'{value} ガイド · NOWEN ヘルプセンター',guides:'{value} ガイド',help:'{value} ヘルプセンター',screenshot:'{value} の画面',
      group:'WeChat をフォローするか QQ グループ {value} に参加できます',unavailable:'{value} · 現在の正式版にはインストールパッケージがありません',r2:'· R2 ダウンロード',github:'GitHub からダウンロード ↗'
    },
    ko: {
      language:'표시 언어',fallback:'이 가이드의 본문은 현재 중국어 간체로 제공됩니다. 원문과 명령어를 그대로 유지합니다.',backupQuery:'백업',
      latest:'최신 정식 버전 {value}',version:'지원 버전: {value}',compose:'정식 버전 {value}의 Compose 설정',zip:'GitHub ZIP 버전: {value}',
      release:'{value} 릴리스 보기 ↗',published:'공개된 가이드 {value}개',count:'{value}개',reading:'읽는 데 약 {value}분',minutes:'{value}분',
      updated:'업데이트: {value}',guidesTitle:'{value} 가이드 · NOWEN 도움말 센터',guides:'{value} 가이드',help:'{value} 도움말 센터',screenshot:'{value} 스크린샷',
      group:'WeChat을 팔로우하거나 QQ 그룹 {value}에 참여할 수도 있습니다',unavailable:'{value} · 현재 정식 버전에는 설치 패키지가 없습니다',r2:'· R2 다운로드',github:'GitHub 대체 다운로드 ↗'
    }
  };
  return Object.fromEntries(Object.entries(values).map(([locale,labels])=>[locale,{messages:Object.fromEntries(keys.map((key,i)=>[key,labels[i]])),formats:formats[locale]}]));
})();
