function Breadcrumb({ page }) {
    return (
        <nav aria-label="Breadcrumb" className="breadcrumb">
            <a href="/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{page}</span>
        </nav>
    );
}

export default Breadcrumb;
