export type Lang = 'en' | 'ko' | 'ja' | 'zh'

export interface Translations {
  // Login
  loginSubtitle: string
  selectProvider: string
  signIn: string
  signUp: string
  email: string
  emailPlaceholder: string
  password: string
  passwordPlaceholder: string
  name: string
  optional: string
  confirmPassword: string
  confirmPasswordPlaceholder: string
  signingIn: string
  signingUp: string
  googleSignIn: string
  or: string
  testAccounts: string
  passwordMismatch: string
  passwordTooShort: string
  providerNeonDesc: string
  providerSupabaseDesc: string
  providerLocalDesc: string
  // Navbar
  navDashboard: string
  navAdmin: string
  navLogout: string
  // Dashboard
  dashboardTitle: string
  dashboardWelcome: string
  accountInfo: string
  labelName: string
  labelEmail: string
  labelRole: string
  labelProvider: string
  labelJoined: string
  labelUserId: string
  accessFeatures: string
  featureBasic: string
  featureBasicDesc: string
  featurePremium: string
  featurePremiumDesc: string
  featureManager: string
  featureManagerDesc: string
  featureAdmin: string
  featureAdminDesc: string
  allowed: string
  blocked: string
  adminAlert: string
  goToAdmin: string
  rbacTitle: string
  rbacCurrentRole: string
  accessible: string
  notAccessible: string
  // Admin
  adminTitle: string
  adminSubtitle: string
  adminWarning: string
  totalUsers: string
  mockData: string
  userList: string
  colName: string
  colEmail: string
  colRole: string
  colProvider: string
  colJoined: string
  rbacConfig: string
  colRoute: string
  colMinRole: string
  colDescription: string
  routePublic: string
  routeLoginOnly: string
  routeDashboard: string
  routePremium: string
  routeManager: string
  routeAdminOnly: string
  // Common
  loading: string
  accessDenied: string
  accessDeniedMsg: string
  backToDashboard: string
  // Role labels
  roleGuest: string
  roleUser: string
  rolePremium: string
  roleManager: string
  roleAdmin: string
}

export const translations: Record<Lang, Translations> = {
  en: {
    loginSubtitle: 'Build Authentication in Minutes',
    selectProvider: 'Select login method',
    signIn: 'Sign In',
    signUp: 'Sign Up',
    email: 'Email',
    emailPlaceholder: 'Enter your email',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    name: 'Name',
    optional: '(optional)',
    confirmPassword: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter your password',
    signingIn: 'Signing in...',
    signingUp: 'Signing up...',
    googleSignIn: 'Sign in with Google',
    or: 'or',
    testAccounts: 'Test Accounts (click to autofill)',
    passwordMismatch: 'Passwords do not match.',
    passwordTooShort: 'Password must be at least 6 characters.',
    providerNeonDesc: 'JWT · PostgreSQL',
    providerSupabaseDesc: 'OAuth · Magic Link',
    providerLocalDesc: 'Dev only',
    navDashboard: 'Dashboard',
    navAdmin: 'Admin',
    navLogout: 'Sign Out',
    dashboardTitle: 'Dashboard',
    dashboardWelcome: 'Welcome, {name}! NextAuth is ready.',
    accountInfo: 'Account Info',
    labelName: 'Name',
    labelEmail: 'Email',
    labelRole: 'Role',
    labelProvider: 'Provider',
    labelJoined: 'Joined',
    labelUserId: 'User ID',
    accessFeatures: 'Access Features',
    featureBasic: 'Basic Features',
    featureBasicDesc: 'Dashboard, profile',
    featurePremium: 'Premium Features',
    featurePremiumDesc: 'Advanced analytics, unlimited usage',
    featureManager: 'Manager Features',
    featureManagerDesc: 'Team management, reports',
    featureAdmin: 'Admin Panel',
    featureAdminDesc: 'User management, system settings',
    allowed: 'Allowed',
    blocked: 'Blocked',
    adminAlert: 'You are logged in as Admin.',
    goToAdmin: 'Admin Panel →',
    rbacTitle: 'RBAC Role Hierarchy',
    rbacCurrentRole: 'Current role: {role} — access up to:',
    accessible: '✓ Accessible',
    notAccessible: '✗ No Access',
    adminTitle: 'Admin Panel',
    adminSubtitle: 'User management & system overview (Mock data in LocalStorage mode)',
    adminWarning: 'LocalStorage Provider is active. Real user data is available with Neon/Supabase.',
    totalUsers: 'Total Users',
    mockData: 'Mock data',
    userList: 'User List',
    colName: 'Name',
    colEmail: 'Email',
    colRole: 'Role',
    colProvider: 'Provider',
    colJoined: 'Joined',
    rbacConfig: 'RBAC Configuration',
    colRoute: 'Route',
    colMinRole: 'Min. Role',
    colDescription: 'Description',
    routePublic: 'Public (auto redirect)',
    routeLoginOnly: 'Public (unauthenticated only)',
    routeDashboard: 'Login required',
    routePremium: 'Premium or above',
    routeManager: 'Manager or above',
    routeAdminOnly: 'Admin only',
    loading: 'Loading...',
    accessDenied: 'Access Denied',
    accessDeniedMsg: 'You do not have permission to access this page.',
    backToDashboard: 'Back to Dashboard',
    roleGuest: 'Guest',
    roleUser: 'User',
    rolePremium: 'Premium',
    roleManager: 'Manager',
    roleAdmin: 'Admin',
  },

  ko: {
    loginSubtitle: '몇 분 만에 인증 시스템 완성',
    selectProvider: '로그인 방법 선택',
    signIn: '로그인',
    signUp: '회원가입',
    email: '이메일',
    emailPlaceholder: '이메일을 입력하세요',
    password: '비밀번호',
    passwordPlaceholder: '비밀번호를 입력하세요',
    name: '이름',
    optional: '(선택)',
    confirmPassword: '비밀번호 확인',
    confirmPasswordPlaceholder: '비밀번호를 다시 입력하세요',
    signingIn: '로그인 중...',
    signingUp: '가입 중...',
    googleSignIn: 'Google로 로그인',
    or: '또는',
    testAccounts: '테스트 계정 (클릭하여 자동 입력)',
    passwordMismatch: '비밀번호가 일치하지 않습니다.',
    passwordTooShort: '비밀번호는 6자 이상이어야 합니다.',
    providerNeonDesc: 'JWT · PostgreSQL',
    providerSupabaseDesc: 'OAuth · 매직 링크',
    providerLocalDesc: '개발 전용',
    navDashboard: '대시보드',
    navAdmin: '관리자',
    navLogout: '로그아웃',
    dashboardTitle: '대시보드',
    dashboardWelcome: '안녕하세요, {name}님! NextAuth에 오신 것을 환영합니다.',
    accountInfo: '내 계정 정보',
    labelName: '이름',
    labelEmail: '이메일',
    labelRole: '역할',
    labelProvider: 'Provider',
    labelJoined: '가입일',
    labelUserId: '사용자 ID',
    accessFeatures: '접근 가능한 기능',
    featureBasic: '일반 기능',
    featureBasicDesc: '대시보드, 프로필 조회',
    featurePremium: '프리미엄 기능',
    featurePremiumDesc: '고급 분석, 무제한 사용',
    featureManager: '매니저 기능',
    featureManagerDesc: '팀 관리, 리포트 생성',
    featureAdmin: '관리자 패널',
    featureAdminDesc: '사용자 관리, 시스템 설정',
    allowed: '허용',
    blocked: '차단',
    adminAlert: '관리자 계정으로 로그인되었습니다.',
    goToAdmin: '관리자 패널 →',
    rbacTitle: 'RBAC 권한 계층',
    rbacCurrentRole: '현재 역할: {role} — 아래 항목까지 접근 가능합니다.',
    accessible: '✓ 접근 가능',
    notAccessible: '✗ 접근 불가',
    adminTitle: '관리자 패널',
    adminSubtitle: '사용자 관리 및 시스템 현황 (LocalStorage 모드 — 목업 데이터)',
    adminWarning: '현재 LocalStorage Provider를 사용 중입니다. 실제 데이터는 Neon/Supabase Provider에서 확인하세요.',
    totalUsers: '전체 사용자',
    mockData: '목업 데이터',
    userList: '사용자 목록',
    colName: '이름',
    colEmail: '이메일',
    colRole: '역할',
    colProvider: 'Provider',
    colJoined: '가입일',
    rbacConfig: 'RBAC 설정 현황',
    colRoute: '라우트',
    colMinRole: '최소 역할',
    colDescription: '설명',
    routePublic: '공개 (자동 리다이렉트)',
    routeLoginOnly: '공개 (비로그인 상태에서만)',
    routeDashboard: '로그인 필요',
    routePremium: '프리미엄 이상',
    routeManager: '매니저 이상',
    routeAdminOnly: '관리자 전용',
    loading: '로딩 중...',
    accessDenied: '접근 권한 없음',
    accessDeniedMsg: '이 페이지에 접근할 권한이 없습니다.',
    backToDashboard: '대시보드로 이동',
    roleGuest: 'Guest',
    roleUser: 'User',
    rolePremium: 'Premium',
    roleManager: 'Manager',
    roleAdmin: 'Admin',
  },

  ja: {
    loginSubtitle: '認証システムを数分で構築',
    selectProvider: 'ログイン方法を選択',
    signIn: 'ログイン',
    signUp: '新規登録',
    email: 'メールアドレス',
    emailPlaceholder: 'メールアドレスを入力',
    password: 'パスワード',
    passwordPlaceholder: 'パスワードを入力',
    name: '名前',
    optional: '(任意)',
    confirmPassword: 'パスワード確認',
    confirmPasswordPlaceholder: 'パスワードを再入力',
    signingIn: 'ログイン中...',
    signingUp: '登録中...',
    googleSignIn: 'Googleでログイン',
    or: 'または',
    testAccounts: 'テストアカウント（クリックで自動入力）',
    passwordMismatch: 'パスワードが一致しません。',
    passwordTooShort: 'パスワードは6文字以上にしてください。',
    providerNeonDesc: 'JWT · PostgreSQL',
    providerSupabaseDesc: 'OAuth · マジックリンク',
    providerLocalDesc: '開発専用',
    navDashboard: 'ダッシュボード',
    navAdmin: '管理者',
    navLogout: 'ログアウト',
    dashboardTitle: 'ダッシュボード',
    dashboardWelcome: 'ようこそ、{name}さん！NextAuthへようこそ。',
    accountInfo: 'アカウント情報',
    labelName: '名前',
    labelEmail: 'メールアドレス',
    labelRole: 'ロール',
    labelProvider: 'プロバイダー',
    labelJoined: '登録日',
    labelUserId: 'ユーザーID',
    accessFeatures: 'アクセス可能な機能',
    featureBasic: '基本機能',
    featureBasicDesc: 'ダッシュボード、プロフィール',
    featurePremium: 'プレミアム機能',
    featurePremiumDesc: '高度な分析、無制限利用',
    featureManager: 'マネージャー機能',
    featureManagerDesc: 'チーム管理、レポート作成',
    featureAdmin: '管理者パネル',
    featureAdminDesc: 'ユーザー管理、システム設定',
    allowed: '許可',
    blocked: '拒否',
    adminAlert: '管理者アカウントでログイン中です。',
    goToAdmin: '管理者パネル →',
    rbacTitle: 'RBACロール階層',
    rbacCurrentRole: '現在のロール: {role} — 以下までアクセス可能：',
    accessible: '✓ アクセス可能',
    notAccessible: '✗ アクセス不可',
    adminTitle: '管理者パネル',
    adminSubtitle: 'ユーザー管理・システム概要（LocalStorageモード — モックデータ）',
    adminWarning: 'LocalStorageプロバイダーが有効です。実際のデータはNeon/Supabaseで確認できます。',
    totalUsers: '総ユーザー数',
    mockData: 'モックデータ',
    userList: 'ユーザー一覧',
    colName: '名前',
    colEmail: 'メールアドレス',
    colRole: 'ロール',
    colProvider: 'プロバイダー',
    colJoined: '登録日',
    rbacConfig: 'RBAC設定状況',
    colRoute: 'ルート',
    colMinRole: '最低ロール',
    colDescription: '説明',
    routePublic: '公開（自動リダイレクト）',
    routeLoginOnly: '公開（未ログイン時のみ）',
    routeDashboard: 'ログイン必須',
    routePremium: 'プレミアム以上',
    routeManager: 'マネージャー以上',
    routeAdminOnly: '管理者専用',
    loading: '読み込み中...',
    accessDenied: 'アクセス拒否',
    accessDeniedMsg: 'このページへのアクセス権限がありません。',
    backToDashboard: 'ダッシュボードへ戻る',
    roleGuest: 'ゲスト',
    roleUser: 'ユーザー',
    rolePremium: 'プレミアム',
    roleManager: 'マネージャー',
    roleAdmin: '管理者',
  },

  zh: {
    loginSubtitle: '几分钟内完成认证系统搭建',
    selectProvider: '选择登录方式',
    signIn: '登录',
    signUp: '注册',
    email: '邮箱',
    emailPlaceholder: '请输入邮箱',
    password: '密码',
    passwordPlaceholder: '请输入密码',
    name: '姓名',
    optional: '（可选）',
    confirmPassword: '确认密码',
    confirmPasswordPlaceholder: '请再次输入密码',
    signingIn: '登录中...',
    signingUp: '注册中...',
    googleSignIn: '使用 Google 登录',
    or: '或',
    testAccounts: '测试账号（点击自动填入）',
    passwordMismatch: '两次输入的密码不一致。',
    passwordTooShort: '密码长度至少为 6 位。',
    providerNeonDesc: 'JWT · PostgreSQL',
    providerSupabaseDesc: 'OAuth · 魔法链接',
    providerLocalDesc: '仅限开发',
    navDashboard: '控制台',
    navAdmin: '管理员',
    navLogout: '退出登录',
    dashboardTitle: '控制台',
    dashboardWelcome: '欢迎，{name}！NextAuth 已就绪。',
    accountInfo: '账号信息',
    labelName: '姓名',
    labelEmail: '邮箱',
    labelRole: '角色',
    labelProvider: '提供商',
    labelJoined: '注册时间',
    labelUserId: '用户 ID',
    accessFeatures: '可访问功能',
    featureBasic: '基础功能',
    featureBasicDesc: '控制台、个人资料',
    featurePremium: '高级功能',
    featurePremiumDesc: '高级分析、无限使用',
    featureManager: '管理功能',
    featureManagerDesc: '团队管理、报告生成',
    featureAdmin: '管理员面板',
    featureAdminDesc: '用户管理、系统设置',
    allowed: '允许',
    blocked: '拒绝',
    adminAlert: '您已以管理员身份登录。',
    goToAdmin: '管理员面板 →',
    rbacTitle: 'RBAC 角色层级',
    rbacCurrentRole: '当前角色：{role} — 可访问以下内容：',
    accessible: '✓ 可访问',
    notAccessible: '✗ 无权访问',
    adminTitle: '管理员面板',
    adminSubtitle: '用户管理与系统概览（LocalStorage 模式 — 模拟数据）',
    adminWarning: '当前使用 LocalStorage 提供商。真实数据请切换至 Neon/Supabase。',
    totalUsers: '总用户数',
    mockData: '模拟数据',
    userList: '用户列表',
    colName: '姓名',
    colEmail: '邮箱',
    colRole: '角色',
    colProvider: '提供商',
    colJoined: '注册时间',
    rbacConfig: 'RBAC 配置',
    colRoute: '路由',
    colMinRole: '最低角色',
    colDescription: '说明',
    routePublic: '公开（自动跳转）',
    routeLoginOnly: '公开（仅未登录时）',
    routeDashboard: '需要登录',
    routePremium: 'Premium 及以上',
    routeManager: 'Manager 及以上',
    routeAdminOnly: '仅管理员',
    loading: '加载中...',
    accessDenied: '访问被拒绝',
    accessDeniedMsg: '您没有访问此页面的权限。',
    backToDashboard: '返回控制台',
    roleGuest: '访客',
    roleUser: '用户',
    rolePremium: '高级',
    roleManager: '管理者',
    roleAdmin: '管理员',
  },
}
