import DetailsImage from '@assets/images/gradient-ui-ux-background.png';

export default function Details() {
    return (
        <div className="max-w-7xl w-full px-6 py-12">
            <div className="grid grid-cols-2 gap-8 mt-10">
                <div className="self-center">
                    <span className="subtitle text-app-primary border-app-primary">Conquistas</span>
                    <p className="font-bold text-2xl text-primary mt-5">Lorem ipsum dolor sit <span className="text-app-primary">amet consectetur adipisicing</span> elit. At, labore eaque ex impedit molestias dolor? Adipisci quidem eos est animi facere eum sint sed necessitatibus nihil obcaecati, ducimus eaque eveniet.</p>
                </div>

                <div className="self-center">
                    <img src={DetailsImage} alt="Rocket" className="w-full object-contain mx-auto" />
                </div>
            </div>
        </div>
    )
}
