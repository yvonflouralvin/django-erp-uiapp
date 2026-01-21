
import React from 'react';
interface LayoutProps {
    children: React.ReactNode;
}
const Layout = (props: LayoutProps) => {
    return <>{props.children}</>
}

export default Layout;
