import { Outlet } from "react-router-dom";
import { DefaultPageTemplate } from "../templates/defaultPageTemplate/defaultPageTemplate";

export default function DefaultPageOutlet() {
    return (
        <DefaultPageTemplate>
            <Outlet />
        </DefaultPageTemplate>
    );
}
