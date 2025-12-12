// assets/js/destiDetail.js

function DestinationDetail({ id, title, desc, detailContent, gallery, specs }) {
    
    // 1. Xử lý nội dung bài viết
    const contentHtml = detailContent ? detailContent : `<p>${desc}</p>`;

    // 2. Xử lý thông số
    const age = specs?.age || "Đang cập nhật";
    const location = specs?.location || "Ngũ Hành Sơn";
    const type = specs?.type || "Di sản";

    // 3. Xử lý Danh sách ảnh (Gallery)
    // Chúng ta sẽ tạo ra một chuỗi HTML chứa tất cả các khối ảnh + chú thích
    let galleryHtml = "";
    
    if (gallery && gallery.length > 0) {
        galleryHtml = gallery.map(item => {
            // Kiểm tra xem có chú thích không?
            // Nếu có: Hiển thị thẻ div caption.
            // Nếu không: Không hiển thị thẻ div caption, nhưng CSS sẽ lo phần khoảng cách.
            const captionHtml = item.caption 
                ? `<div class="article__caption"> ${item.caption}</div>`
                : '';

            return `
                <div class="article__image-block">
                    <img src="${item.url}" alt="${title}" />
                    ${captionHtml}
                </div>
            `;
        }).join('');
    }

    return `
        <article class="tree-article" id="detail-${id}">
            <div class="article__header">
                <span class="article__number">0${id + 1}.</span>
                <h2 class="article__title">${title}</h2>
            </div>

            <div class="article__gallery-container">
                ${galleryHtml}
            </div>

            <div class="article__body">
                <div class="article__specs-box">
                    <div class="spec-item">
                        <span class="label">Tuổi đời:</span>
                        <span class="value">${age}</span>
                    </div>
                    <div class="spec-item">
                        <span class="label">Loại cây:</span>
                        <span class="value">${type}</span>
                    </div>
                    <div class="spec-item">
                        <span class="label">Vị trí:</span>
                        <span class="value">${location}</span>
                    </div>
                </div>

                <div class="article__content-text">
                    ${contentHtml}
                </div>
            </div>
            
            <div class="article__divider">
                <i class="ri-leaf-fill"></i>
            </div>
        </article>
    `;
}

export default DestinationDetail;