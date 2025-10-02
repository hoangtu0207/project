const courses = [
    {
        id: 1,
        title: "Tiếng Anh Giao Tiếp",
        description: "Nâng cao kỹ năng giao tiếp tiếng Anh hàng ngày.",
        image: "/logoLingGo.png"
    },
    {
        id: 2,
        title: "Lập Trình Web Cơ Bản",
        description: "Học HTML, CSS, JavaScript từ con số 0.",
        image: "/logoLingGo.png"
    },
    {
        id: 3,
        title: "Kỹ Năng Thuyết Trình",
        description: "Tự tin trình bày trước đám đông và hội nghị.",
        image: "/logoLingGo.png"
    }
];

export default function Main() {
    return (
        <main className="flex-1 px-6 py-10">
            <h2 className="text-xl font-semibold text-center mb-8">
                Khóa học Online nổi bật
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {courses.map(course => (
                    <div key={course.id} className="bg-gray-200 flex flex-col items-center justify-center rounded shadow p-4 hover:bg-blue-200 hover:text-white transition transform hover:-translate-y-1">
                        <img src={course.image} alt={course.title} className="w-16 h-16 mb-4" />
                        <h3 className="text-lg font-bold mb-2">{course.title}</h3>
                        <p className="text-sm text-center">{course.description}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}
