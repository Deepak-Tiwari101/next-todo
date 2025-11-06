import {Divider} from "@mui/joy";

export default function Container({children}: {children: React.ReactNode}) {
    return (
        <>
            <Divider orientation="horizontal">
                Todo cards
            </Divider>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-10 my-6">
                {children}
            </div>
        </>
    )
}