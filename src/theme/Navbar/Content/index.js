import React from 'react';
import clsx from 'clsx';
import {
    ErrorCauseBoundary,
    ThemeClassNames,
    useThemeConfig,
} from '@docusaurus/theme-common';
import {
    splitNavbarItems,
    useNavbarMobileSidebar,
} from '@docusaurus/theme-common/internal';
import NavbarItem from '@theme/NavbarItem';
import NavbarColorModeToggle from '@theme/Navbar/ColorModeToggle';
import NavbarLogo from '@theme/Navbar/Logo';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import NavbarSearch from '@theme/Navbar/Search';
import SearchBar from '@theme/SearchBar';

function useNavbarItems() {
    return useThemeConfig().navbar.items;
}

function NavbarItems({items}) {
    return (
        <>
            {items.map((item, index) => (
                <ErrorCauseBoundary
                    key={index}
                    onError={(error) =>
                        new Error(
                            `A navbar item failed to render:\n${JSON.stringify(item, null, 2)}`,
                            {cause: error},
                        )
                    }>
                    <NavbarItem {...item} />
                </ErrorCauseBoundary>
            ))}
        </>
    );
}

function NavbarContentLayout({left, center, right}) {
    return (
        <div className="navbar__inner wiki-navbar__inner">
            <div
                className={clsx(
                    ThemeClassNames.layout.navbar.containerLeft,
                    'navbar__items',
                )}>
                {left}
            </div>

            <div className="wiki-navbar__center">{center}</div>

            <div
                className={clsx(
                    ThemeClassNames.layout.navbar.containerRight,
                    'navbar__items navbar__items--right',
                )}>
                {right}
            </div>
        </div>
    );
}

export default function NavbarContent() {
    const mobileSidebar = useNavbarMobileSidebar();
    const items = useNavbarItems();
    const [leftItems, rightItems] = splitNavbarItems(items);

    // The current site does not declare a `type: 'search'` navbar item,
    // so its search bar is the standard automatic one.
    const hasExplicitSearchItem = items.some((item) => item.type === 'search');

    return (
        <NavbarContentLayout
            left={
                <>
                    {!mobileSidebar.disabled && <NavbarMobileSidebarToggle />}
                    <NavbarLogo />
                    <NavbarItems items={leftItems} />
                </>
            }
            center={
                !hasExplicitSearchItem && (
                    <NavbarSearch>
                        <SearchBar />
                    </NavbarSearch>
                )
            }
            right={
                <>
                    <NavbarItems items={rightItems} />
                    <NavbarColorModeToggle className="wiki-navbar__color-mode" />
                </>
            }
        />
    );
}