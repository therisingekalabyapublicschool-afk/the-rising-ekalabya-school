import {
    FaLeaf, FaHeart, FaBook, FaPencilAlt, FaSchool,
    FaMask, FaPaintBrush, FaBookOpen, FaFlag, FaFutbol,
    FaHandshake, FaPuzzlePiece, FaMedal, FaDesktop, FaLock,
    FaChild, FaLayerGroup, FaUserTie, FaMusic,
    FaGraduationCap, FaShieldAlt, FaStar, FaLightbulb,
    FaTrophy, FaSmile, FaUserCheck, FaBrain, FaUsers,
    FaChartLine, FaBalanceScale, FaPalette, FaArrowUp,
} from 'react-icons/fa'

export const iconMap = {
    // classes
    seedling: FaLeaf,
    heart: FaHeart,
    book: FaBook,
    pencil: FaPencilAlt,
    school: FaSchool,

    // events
    theater: FaMask,
    paintbrush: FaPaintBrush,
    bookopen: FaBookOpen,
    flag: FaFlag,
    futbol: FaFutbol,
    handshake: FaHandshake,
    puzzle: FaPuzzlePiece,
    medal: FaMedal,

    // facilities
    desktop: FaDesktop,
    lock: FaLock,
    child: FaChild,
    layers: FaLayerGroup,
    usertie: FaUserTie,
    leaf: FaLeaf,

    // gallery
    music: FaMusic,

    // misc
    graduation: FaGraduationCap,
    shield: FaShieldAlt,
    star: FaStar,
    lightbulb: FaLightbulb,
    trophy: FaTrophy,
    smile: FaSmile,
    usercheck: FaUserCheck,
    brain: FaBrain,
    users: FaUsers,
    chart: FaChartLine,
    balance: FaBalanceScale,
    palette: FaPalette,
    arrowup: FaArrowUp,
}

export function getIcon(key, props = {}) {
    const IconComponent = iconMap[key]
    if (!IconComponent) return null
    return <IconComponent {...props} />
}
