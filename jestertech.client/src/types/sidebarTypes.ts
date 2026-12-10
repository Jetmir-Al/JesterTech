import { faCartShopping, faChartBar, faCircleInfo, faCircleQuestion, faEnvelope, faFileContract, faHouse, faLayerGroup, faRotateLeft, faShop, faTachographDigital, faUserGear } from "@fortawesome/free-solid-svg-icons";



export const NavigationSideBar = [
    [
        {
            "label": "Home",
            "navigate": "/",
            "icon": faHouse
        },
        {
            "label": "Dashboard",
            "navigate": "/dashboard",
            "icon": faTachographDigital
        },
    ],

    [
        {
            "label": "All Products",
            "navigate": "/products",
            "icon": faShop
        },
        {
            "label": "Compare Items",
            "navigate": "/compare",
            "icon": faChartBar
        },
        {
            "label": "Shopping Cart",
            "navigate": "/cart",
            "icon": faCartShopping
        },
    ],
    [
        {
            "label": "Profile",
            "navigate": "/profile",
            "icon": faUserGear
        }
    ],
    [
        {
            "label": "About Us",
            "navigate": "/about",
            "icon": faCircleInfo
        },
        {
            "label": "Categories",
            "navigate": "/categories",
            "icon": faLayerGroup
        },
        {
            "label": "Contact",
            "navigate": "/contact",
            "icon": faEnvelope
        },
        {
            "label": "FAQ & Shipping",
            "navigate": "/faq",
            "icon": faCircleQuestion
        },
        {
            "label": "Returns",
            "navigate": "/returns",
            "icon": faRotateLeft
        },
        {
            "label": "Terms",
            "navigate": "/terms",
            "icon": faFileContract
        },
    ]
]