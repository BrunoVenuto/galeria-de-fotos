type Props = {
    image: string;
    closeModal: () => void
}

export const Modal = ({ image, closeModal }: Props) => {
    return (
        <>
            <div onClick={closeModal} className="fixed left-0 right-0 bottom-0 flex justify-center items-center bg-black/90">
                <img src={`/${image}`} alt="" className="max-w-full max-h-[100vh] object-contain rounded-lg" />
            </div>
            <div onClick={closeModal} className="fixed top-5 right-5 w-10 h-10 cursor-pointer text-white text-5xl">
                x
            </div>
        </>
    )
}