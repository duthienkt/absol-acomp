

function testMenu(){
    var items = [
        {
            value: -1,
            text: "Công ty Cổ phần cấp nước Phú Thọ",
            icon: {
                tag: "span",
                class: [
                    "mdi",
                    "mdi-home-variant"
                ]
            },
            items: [
                {
                    value: -2,
                    text: "Ban Lãnh đạo",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 8,
                            text: "Bùi Thị Minh Thanh",
                            code: "buithiminhthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "bui thi minh thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 3,
                            text: "Đoàn Thị Kim Quy",
                            code: "doanthikimquy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan thi kim quy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 452,
                            text: "Nguyễn Đình Tuyến",
                            code: "nguyendinhtuyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen dinh tuyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                4
                            ]
                        },
                        {
                            value: 5,
                            text: "Nguyễn Nam Hải",
                            code: "nguyennamhai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen nam hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 2,
                            text: "Nguyễn Văn Bút",
                            code: "nguyenvanbut",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van but",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 6,
                            text: "Phí Quốc Huy",
                            code: "phiquochuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phi quoc huy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 7,
                            text: "Vũ Thị Ngọc Lan",
                            code: "vuthingoclan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu thi ngoc lan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "ban lanh dao",
                    noSelect: false
                },
                {
                    value: -10,
                    text: "Ban quản lý dự án thoát nước",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [],
                    sortText: "ban quan ly du an thoat nuoc"
                },
                {
                    value: -41,
                    text: "Học việc",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 471,
                            text: "Nguyễn Hoàng Thùy Dương",
                            code: "nguyenhoangthuyduong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen hoang thuy duong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "hoc viec",
                    noSelect: false
                },
                {
                    value: -12,
                    text: "Phòng chống thất thu thất thoát",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 90,
                            text: "Bùi Ngọc Hanh",
                            code: "buingochanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "bui ngoc hanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 93,
                            text: "Cao Xuân Huy",
                            code: "caoxuanhuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "cao xuan huy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 99,
                            text: "Đỗ Văn Minh",
                            code: "dovanminh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do van minh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 87,
                            text: "Hoàng Vương Long",
                            code: "hoangvuonglong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang vuong long",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 102,
                            text: "Kim Văn Hưng",
                            code: "kimvanhung1977",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "kim van hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 103,
                            text: "Lê Văn Luân",
                            code: "levanluan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le van luan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 89,
                            text: "Lê Xuân Dũng",
                            code: "lexuandung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le xuan dung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 473,
                            text: "Ngô Phan Anh",
                            code: "ngophananh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ngo phan anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                85,
                                466
                            ]
                        },
                        {
                            value: 96,
                            text: "Nguyễn Chí Cảnh",
                            code: "nguyenchicanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen chi canh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 104,
                            text: "Nguyễn Đức Mạnh",
                            code: "nguyenducmanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen duc manh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 455,
                            text: "Nguyễn Huy Chinh",
                            code: "nguyenhuychinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen huy chinh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                357
                            ]
                        },
                        {
                            value: 92,
                            text: "Nguyễn Minh Hải",
                            code: "nguyenminhhai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen minh hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 101,
                            text: "Nguyễn Tiến Dũng 82",
                            code: "nguyentiendung82",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen tien dung 82",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 95,
                            text: "Nguyễn Trường Sơn",
                            code: "nguyentruongson",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen truong son",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 91,
                            text: "Nguyễn Văn Tiến 1991",
                            code: "nguyenvantien1991",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van tien 1991",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 97,
                            text: "Nguyễn Văn Vệ",
                            code: "nguyenvanve",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van ve",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 86,
                            text: "Phạm Quang Huy",
                            code: "phamquanghuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham quang huy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 88,
                            text: "Vũ Quang Thiệu",
                            code: "vuquangthieu",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu quang thieu",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong chong that thu that thoat",
                    noSelect: false
                },
                {
                    value: -8,
                    text: "Phòng công nghệ thông tin",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 56,
                            text: "Đoàn Hải Hưng",
                            code: "doanhaihung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan hai hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 55,
                            text: "Hà Minh Tuân",
                            code: "haminhtuan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha minh tuan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 53,
                            text: "Lê Văn Vinh",
                            code: "levanvinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le van vinh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 52,
                            text: "Nguyễn Quang Tuyến",
                            code: "nguyenquangtuyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen quang tuyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong cong nghe thong tin",
                    noSelect: false
                },
                {
                    value: -5,
                    text: "Phòng kế hoạch đầu tư",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 32,
                            text: "Bùi Thị Hoàng Yến",
                            code: "buithihoangyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "bui thi hoang yen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 474,
                            text: "Đào Quý Hưng",
                            code: "daoquyhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "dao quy hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                469,
                                470
                            ]
                        },
                        {
                            value: 28,
                            text: "Đoàn Diệu Hương",
                            code: "doandieuhuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan dieu huong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 33,
                            text: "Dương Ngọc Anh",
                            code: "duongngocanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "duong ngoc anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 34,
                            text: "Nguyễn Hoàng Linh",
                            code: "nguyenhoanglinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen hoang linh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 31,
                            text: "Nguyễn Thị Thanh Thúy",
                            code: "nguyenthithanhthuy1989",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thanh thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 30,
                            text: "Nguyễn Tiến Thành",
                            code: "nguyentienthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen tien thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 29,
                            text: "Phí Thu Hằng",
                            code: "phithuhang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phi thu hang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong ke hoach dau tu",
                    noSelect: false
                },
                {
                    value: -4,
                    text: "Phòng kế toán tài vụ",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 23,
                            text: "Hà Thị Thúy Duy",
                            code: "hathithuyduy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha thi thuy duy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 441,
                            text: "Hoàng Linh Chi",
                            code: "hoanglinhchi",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang linh chi",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 26,
                            text: "Ngô Thị Diệu Linh",
                            code: "ngothidieulinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ngo thi dieu linh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 21,
                            text: "Nguyễn Thị Thu Hương",
                            code: "nguyenthithuhuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thu huong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 22,
                            text: "Phạm Thị Thu Hằng",
                            code: "phamthithuhang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham thi thu hang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 25,
                            text: "Trần Thị Xuân Sáng",
                            code: "tranthixuansang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thi xuan sang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 24,
                            text: "Trương Thị Hải Anh",
                            code: "truongthihaianh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "truong thi hai anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong ke toan tai vu",
                    noSelect: false
                },
                {
                    value: -13,
                    text: "Phòng kiểm tra quy chế sử dụng nước",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 107,
                            text: "Nguyễn Thị Thanh Bình",
                            code: "nguyenthithanhbinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thanh binh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 106,
                            text: "Nguyễn Thu Phương",
                            code: "nguyenthuphuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thu phuong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 105,
                            text: "Tạ Thị Hồng Tích",
                            code: "tathihongtich",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta thi hong tich",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 108,
                            text: "Trần Thu Thảo",
                            code: "tranthuthao",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thu thao",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong kiem tra quy che su dung nuoc",
                    noSelect: false
                },
                {
                    value: -6,
                    text: "Phòng kỹ thuật",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 296,
                            text: "Chu Hồng Phúc",
                            code: "chuhongphuc",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "chu hong phuc",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 42,
                            text: "Đỗ Thị Thanh Hà",
                            code: "dothithanhha",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do thi thanh ha",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 40,
                            text: "Nguyễn Huy Hoàng",
                            code: "nguyenhuyhoang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen huy hoang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 39,
                            text: "Nguyễn Mai Hương",
                            code: "nguyenmaihuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen mai huong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 41,
                            text: "Nguyễn Tiến Hưng",
                            code: "nguyentienhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen tien hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 38,
                            text: "Phạm Trung Thành",
                            code: "phamtrungthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham trung thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 35,
                            text: "Phan Thị Thanh Lịch",
                            code: "phanthithanhlich",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phan thi thanh lich",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 454,
                            text: "Trần Ngọc Anh",
                            code: "tranngocanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran ngoc anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                1,
                                449,
                                451,
                                453
                            ]
                        },
                        {
                            value: 339,
                            text: "Trần Xuân Thành",
                            code: "tranxuanthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran xuan thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 389,
                            text: "Triệu Văn Nhất",
                            code: "trieuvannhat",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "trieu van nhat",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 43,
                            text: "Vũ Thị Hoa",
                            code: "vuthihoa",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu thi hoa",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong ky thuat",
                    noSelect: false
                },
                {
                    value: -21,
                    text: "Phòng quản lý chất lượng nước",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 148,
                            text: "Đoàn Thùy Linh",
                            code: "doanthuylinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan thuy linh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 145,
                            text: "Nguyễn Sơn Tùng",
                            code: "nguyensontung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen son tung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 149,
                            text: "Nguyễn Thị Thu Trang",
                            code: "nguyenthithutrang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thu trang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 144,
                            text: "Nguyễn Thị Tuyến",
                            code: "nguyenthituyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi tuyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 150,
                            text: "Phạm Hồng Trường",
                            code: "phamhongtruong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham hong truong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 147,
                            text: "Phí Thị Kiều Oanh",
                            code: "phithikieuoanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phi thi kieu oanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 146,
                            text: "Vũ Thị Lan",
                            code: "vuthilan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu thi lan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong quan ly chat luong nuoc",
                    noSelect: false
                },
                {
                    value: -7,
                    text: "Phòng thị trường và dịch vụ khách hàng",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 47,
                            text: "Đoàn Thị Ngọc Yến",
                            code: "doanthingocyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan thi ngoc yen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 46,
                            text: "Đoàn Thị Thu Thủy",
                            code: "doanthithuthuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "doan thi thu thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 50,
                            text: "Lê Thị Thanh Hà",
                            code: "lethithanhha",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi thanh ha",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 45,
                            text: "Nguyễn Thị Kim Oanh",
                            code: "nguyenthikimoanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi kim oanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 44,
                            text: "Nguyễn Văn Hà",
                            code: "nguyenvanha",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van ha",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 51,
                            text: "Phạm Ngọc Khánh",
                            code: "phamngockhanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham ngoc khanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 48,
                            text: "Phạm Thị Linh",
                            code: "phamthilinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham thi linh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 49,
                            text: "Trịnh Diệu Linh",
                            code: "trinhdieulinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "trinh dieu linh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong thi truong va dich vu khach hang",
                    noSelect: false
                },
                {
                    value: -9,
                    text: "Phòng thiết kế",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 59,
                            text: "Đặng Thái Nam",
                            code: "dangthainam",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "dang thai nam",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 62,
                            text: "Đỗ Tuấn Anh",
                            code: "dotuananh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do tuan anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 435,
                            text: "Nguyễn Minh Quang",
                            code: "nguyenminhquang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen minh quang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 61,
                            text: "Nguyễn Quang Hưng",
                            code: "nguyenquanghung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen quang hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 63,
                            text: "Nguyễn Thị Ngọc Ánh",
                            code: "nguyenthingocanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi ngoc anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 60,
                            text: "Phí Quang Minh",
                            code: "phiquangminh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phi quang minh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 298,
                            text: "Trần Trung Đông",
                            code: "trantrungdong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran trung dong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 163,
                            text: "Trần Trung Hiếu",
                            code: "trantrunghieu",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran trung hieu",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong thiet ke",
                    noSelect: false
                },
                {
                    value: -11,
                    text: "Phòng thu ngân",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 69,
                            text: "Bùi Thị Cúc",
                            code: "buithicuc",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "bui thi cuc",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 83,
                            text: "Chu Thị Kiều Trang",
                            code: "chuthikieutrang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "chu thi kieu trang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 76,
                            text: "Đỗ Thị Lan",
                            code: "dothilan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do thi lan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 65,
                            text: "Lê Thị Hồng Ánh",
                            code: "lethihonganh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi hong anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 77,
                            text: "Lê Thị Nhung",
                            code: "lethinhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi nhung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 72,
                            text: "Lê Thị Thu",
                            code: "lethithu",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi thu",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 70,
                            text: "Lê Thị Thu Hường",
                            code: "lethithuhuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi thu huong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 64,
                            text: "Lê Thu Hiền",
                            code: "lethuhien",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thu hien",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 73,
                            text: "Nguyễn Thị Bích Hiển",
                            code: "nguyenthibichhien",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi bich hien",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 75,
                            text: "Nguyễn Thị Định",
                            code: "nguyenthidinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi dinh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 78,
                            text: "Nguyễn Thị Lâm Thúy",
                            code: "nguyenthilamthuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi lam thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 81,
                            text: "Nguyễn Thị Nhung",
                            code: "nguyenthinhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi nhung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 472,
                            text: "Nguyễn Thị Quy",
                            code: "nguyenthiquy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi quy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                136
                            ]
                        },
                        {
                            value: 74,
                            text: "Nguyễn Thị Thu Hồng",
                            code: "nguyenthithuhong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thu hong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 68,
                            text: "Nguyễn Thị Tuyết Lan",
                            code: "nguyenthituyetlan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi tuyet lan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 66,
                            text: "Phạm Thị Bích Thủy",
                            code: "phamthibichthuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham thi bich thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 80,
                            text: "Phùng Thị Huệ",
                            code: "phungthihue",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phung thi hue",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 79,
                            text: "Tạ Thị Hồng Vân",
                            code: "tathihongvan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta thi hong van",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 82,
                            text: "Trần Thị Đài Trang",
                            code: "tranthidaitrang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thi dai trang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 71,
                            text: "Trần Thị Minh Hằng",
                            code: "tranthiminhhang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thi minh hang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 84,
                            text: "Trịnh Thị Quỳnh Mai",
                            code: "trinhthiquynhmai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "trinh thi quynh mai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 67,
                            text: "Vũ Thị Khánh Huyền",
                            code: "vuthikhanhhuyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu thi khanh huyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "phong thu ngan",
                    noSelect: false
                },
                {
                    value: -3,
                    text: "Phòng tổ chức hành chính và đào tạo",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 9,
                            text: "Hà Kiều Hưng",
                            code: "hakieuhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha kieu hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 10,
                            text: "Hà Thị Thanh Tuấn",
                            code: "hathithanhtuan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha thi thanh tuan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 11,
                            text: "Lê Thị Lan Anh",
                            code: "lethilananh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi lan anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 13,
                            text: "Nguyễn Thị Nhài",
                            code: "nguyenthinhai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi nhai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 12,
                            text: "Nhạc Phương Anh",
                            code: "nhacphuonganh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nhac phuong anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -107,
                            text: "Bộ phận Hành chính 1 cửa",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 18,
                                    text: "Hà Thị Tuyết Mai",
                                    code: "hathituyetmai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi tuyet mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 17,
                                    text: "Hoàng Thùy Linh",
                                    code: "hoangthuylinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thuy linh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 14,
                                    text: "Nguyễn Thị Dự",
                                    code: "nguyenthidu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi du",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 15,
                                    text: "Trần Thị Hiển",
                                    code: "tranthihien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi hien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh 1 cua",
                            noSelect: false
                        },
                        {
                            value: -108,
                            text: "Bộ phận Kẹp Chì",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 20,
                                    text: "Nguyễn Xuân Hảo",
                                    code: "nguyenxuanhao",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen xuan hao",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 19,
                                    text: "Vũ Mạnh Hòa",
                                    code: "vumanhhoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu manh hoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan kep chi",
                            noSelect: false
                        },
                        {
                            value: -109,
                            text: "Bộ phận Tạp vụ",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 16,
                                    text: "Nguyễn Thị Đông",
                                    code: "nguyenthidong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi dong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan tap vu",
                            noSelect: false
                        }
                    ],
                    sortText: "phong to chuc hanh chinh va dao tao",
                    noSelect: false
                },
                {
                    value: -17,
                    text: "Tổ bảo vệ",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 122,
                            text: "Nguyễn Mạnh Huyền",
                            code: "nguyenmanhhuyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen manh huyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 443,
                            text: "Nguyễn Văn Thanh",
                            code: "nguyenvanthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                121
                            ]
                        },
                        {
                            value: 123,
                            text: "Nguyễn Xuân Thanh",
                            code: "nguyenxuanthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen xuan thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 124,
                            text: "Tô Xuân Đường",
                            code: "toxuanduong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "to xuan duong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "to bao ve",
                    noSelect: false
                },
                {
                    value: -18,
                    text: "Tổ điều phối",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 127,
                            text: "Ngô Văn Tuấn",
                            code: "ngovantuan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ngo van tuan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 126,
                            text: "Nguyễn Đức Cường",
                            code: "nguyenduccuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen duc cuong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 128,
                            text: "Nguyễn Văn Sáu",
                            code: "nguyenvansau",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van sau",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 125,
                            text: "Tạ Anh Đức",
                            code: "taanhduc",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta anh duc",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 129,
                            text: "Vũ Huy Phương",
                            code: "vuhuyphuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu huy phuong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "to dieu phoi",
                    noSelect: false
                },
                {
                    value: -16,
                    text: "Tổ lái xe",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 119,
                            text: "Hà Huy Thùy",
                            code: "hahuythuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha huy thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 117,
                            text: "Hoàng Công Sơn",
                            code: "hoangcongson",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang cong son",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 120,
                            text: "Phạm Thành Đức",
                            code: "phamthanhduc",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham thanh duc",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 118,
                            text: "Trần Văn Trọng",
                            code: "tranvantrong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran van trong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "to lai xe",
                    noSelect: false
                },
                {
                    value: -15,
                    text: "Tổ thi công chuyển đổi",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 114,
                            text: "Nguyễn Văn Chiển",
                            code: "nguyenvanchien",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van chien",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 113,
                            text: "Tạ Văn Anh",
                            code: "tavananh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta van anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 115,
                            text: "Tống Thị Vĩnh",
                            code: "tongthivinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tong thi vinh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 116,
                            text: "Trịnh Quốc Hải",
                            code: "trinhquochai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "trinh quoc hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "to thi cong chuyen doi",
                    noSelect: false
                },
                {
                    value: -40,
                    text: "Trung tâm điều hành hệ thống cấp nước",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 36,
                            text: "Cao Anh Dũng",
                            code: "caoanhdung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "cao anh dung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 37,
                            text: "Lê Bá Tú",
                            code: "lebatu",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le ba tu",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 57,
                            text: "Nguyễn Trung Thành",
                            code: "nguyentrungthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen trung thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 54,
                            text: "Nguyễn Tuấn Minh",
                            code: "nguyentuanminh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen tuan minh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 58,
                            text: "Vũ Thị Bích Hải",
                            code: "vuthibichhai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "vu thi bich hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "trung tam dieu hanh he thong cap nuoc",
                    noSelect: false
                },
                {
                    value: -19,
                    text: "Trung tâm kiểm định đồng hồ",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 27,
                            text: "Cao Thị Thúy Hồng",
                            code: "caothithuyhong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "cao thi thuy hong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 131,
                            text: "Hà Phương Sơn",
                            code: "haphuongson",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha phuong son",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 134,
                            text: "Hà Văn Xuân",
                            code: "havanxuan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha van xuan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 132,
                            text: "Hoàng Mạnh Hùng",
                            code: "hoangmanhhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang manh hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 130,
                            text: "Nguyễn Đức Hải",
                            code: "nguyenduchai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen duc hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 135,
                            text: "Nguyễn Văn Phượng",
                            code: "nguyenvanphuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van phuong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 133,
                            text: "Tạ Anh Trung",
                            code: "taanhtrung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta anh trung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "trung tam kiem dinh dong ho",
                    noSelect: false
                },
                {
                    value: -30,
                    text: "Xí nghiệp cấp nước Cẩm Khê",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 310,
                            text: "Nguyễn Trung Thước",
                            code: "nguyentrungthuoc",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen trung thuoc",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -44,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 450,
                                    text: "Ngô Ngọc Thắng",
                                    code: "ngongocthang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo ngoc thang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        330
                                    ]
                                },
                                {
                                    value: 333,
                                    text: "Nguyễn Đình Thành",
                                    code: "nguyendinhthanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen dinh thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 332,
                                    text: "Nguyễn Tiến Dũng 1987",
                                    code: "nguyentiendung1987",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen tien dung 1987",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 335,
                                    text: "Phan Đức Cường",
                                    code: "phanduccuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "phan duc cuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 334,
                                    text: "Trần Đình Hồng",
                                    code: "trandinhhong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran dinh hong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 331,
                                    text: "Vũ Đức Nguyên",
                                    code: "vuducnguyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu duc nguyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 336,
                                    text: "Vũ Trung Đức",
                                    code: "vutrungduc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu trung duc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -106,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 318,
                                    text: "Trịnh Thị Minh Thu",
                                    code: "trinhthiminhthu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trinh thi minh thu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -43,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 316,
                                    text: "Cao Thị Phương Liên",
                                    code: "caothiphuonglien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "cao thi phuong lien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 315,
                                    text: "Lê Thị Lệ Thủy",
                                    code: "lethilethuy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi le thuy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 327,
                                    text: "Mùi Thị Hiền",
                                    code: "muithihien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "mui thi hien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 317,
                                    text: "Trần Thị Hồng Hạnh",
                                    code: "tranthihonghanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi hong hanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -45,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 323,
                                    text: "Đỗ Duy Chinh",
                                    code: "doduychinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do duy chinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 319,
                                    text: "Lê Như Mai",
                                    code: "lenhumai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le nhu mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 320,
                                    text: "Lê Thị Hoa Mai",
                                    code: "lethihoamai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi hoa mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 325,
                                    text: "Ngô Anh Hải",
                                    code: "ngoanhhai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo anh hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 326,
                                    text: "Nguyễn Anh Tuấn",
                                    code: "nguyenanhtuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen anh tuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 329,
                                    text: "Nguyễn Quang Tuấn",
                                    code: "nguyenquangtuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen quang tuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 322,
                                    text: "Nguyễn Thành Chung",
                                    code: "nguyenthanhchung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh chung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 324,
                                    text: "Nguyễn Văn Sơn",
                                    code: "nguyenvanson",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van son",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 321,
                                    text: "Nhâm Quốc Vương",
                                    code: "nhamquocvuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nham quoc vuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 328,
                                    text: "Phạm Văn Thuật",
                                    code: "phamvanthuat",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "pham van thuat",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -46,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 311,
                                    text: "Nguyễn Quốc Huy 1993",
                                    code: "nguyenquochuy1993",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen quoc huy 1993",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 313,
                                    text: "Nguyễn Thị Sửu",
                                    code: "nguyenthisuu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi suu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 314,
                                    text: "Nguyễn Thị Thắm",
                                    code: "nguyenthitham",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi tham",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc cam khe",
                    noSelect: false
                },
                {
                    value: -39,
                    text: "Xí nghiệp cấp nước Đoan Hùng",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 432,
                            text: "Nguyễn Đức Quân",
                            code: "nguyenducquan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen duc quan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 431,
                            text: "Trần Duy Hưng",
                            code: "tranduyhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran duy hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -50,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 237,
                                    text: "Nguyễn Trung Kiên 1987",
                                    code: "nguyentrungkien1987",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen trung kien 1987",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 238,
                                    text: "Phạm Chí Công",
                                    code: "phamchicong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "pham chi cong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -47,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 434,
                                    text: "Nguyễn Ngọc Hòa",
                                    code: "nguyenngochoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc hoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -48,
                            text: "Bộ phận vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 305,
                                    text: "Bùi Văn Quảng",
                                    code: "buivanquang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui van quang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 436,
                                    text: "Nguyễn Thanh Tùng",
                                    code: "nguyenthanhtung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh tung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 438,
                                    text: "Nguyễn Thị Chính",
                                    code: "nguyenthichinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi chinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 437,
                                    text: "Phí Thị Thu Hà",
                                    code: "phithithuha",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "phi thi thu ha",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -49,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 433,
                                    text: "Phí Văn Phú",
                                    code: "phivanphu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "phi van phu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc doan hung",
                    noSelect: false
                },
                {
                    value: -33,
                    text: "Xí nghiệp cấp nước Hạ Hòa",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 375,
                            text: "Hoàng Thái Sơn",
                            code: "hoangthaison",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang thai son",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -99,
                            text: "Bộ phận Bảo vệ",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 376,
                                    text: "Nguyễn Quang Thông",
                                    code: "nguyenquangthong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen quang thong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan bao ve",
                            noSelect: false
                        },
                        {
                            value: -53,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 383,
                                    text: "Hoàng Cảnh Thuận",
                                    code: "hoangcanhthuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang canh thuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 384,
                                    text: "Trần Trung Nam",
                                    code: "trantrungnam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran trung nam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -51,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 377,
                                    text: "Nguyễn Thị Thanh Hòa",
                                    code: "nguyenthithanhhoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thanh hoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 378,
                                    text: "Nguyễn Thị Thu Hà",
                                    code: "nguyenthithuha",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thu ha",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -52,
                            text: "Bộ phận vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 379,
                                    text: "Hồ Đình Kiều",
                                    code: "hodinhkieu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ho dinh kieu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 381,
                                    text: "Nguyễn Ngọc Hùng",
                                    code: "nguyenngochung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 380,
                                    text: "Nguyễn Ngọc Hướng",
                                    code: "nguyenngochuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 382,
                                    text: "Phạm Thanh Huy",
                                    code: "phamthanhhuy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "pham thanh huy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -54,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 312,
                                    text: "Nguyễn Đức Hiền",
                                    code: "nguyenduchien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen duc hien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc ha hoa",
                    noSelect: false
                },
                {
                    value: -26,
                    text: "Xí nghiệp cấp nước Lâm Thao",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 202,
                            text: "Hoàng Xuân Nam",
                            code: "hoangxuannam",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang xuan nam",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 201,
                            text: "Lê Văn Thành",
                            code: "levanthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le van thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -56,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 214,
                                    text: "Hà Hải Nam",
                                    code: "hahainam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha hai nam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 215,
                                    text: "Hà Văn Quang",
                                    code: "havanquang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha van quang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 217,
                                    text: "Hoàng Văn Bảy",
                                    code: "hoangvanbay",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang van bay",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 213,
                                    text: "Lê Văn Thắng",
                                    code: "levanthang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le van thang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 223,
                                    text: "Nguyễn Đức Duẩn",
                                    code: "nguyenducduan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen duc duan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 218,
                                    text: "Nguyễn Hải Đăng",
                                    code: "nguyenhaidang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen hai dang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 216,
                                    text: "Nguyễn Văn Tiến",
                                    code: "nguyenvantien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van tien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 222,
                                    text: "Trần Bình Nguyên",
                                    code: "tranbinhnguyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran binh nguyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -101,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 205,
                                    text: "Trần Thị Minh Tâm",
                                    code: "tranthiminhtam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi minh tam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -58,
                            text: "Bộ phận Thi công",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 221,
                                    text: "Lâm Thị Minh Huệ",
                                    code: "lamthiminhhue",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "lam thi minh hue",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 219,
                                    text: "Nguyễn Hữu Chỉnh",
                                    code: "nguyenhuuchinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen huu chinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thi cong",
                            noSelect: false
                        },
                        {
                            value: -57,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 210,
                                    text: "Hà Thị Hồng",
                                    code: "hathihong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi hong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 220,
                                    text: "Hoàng Thị Hồng Ánh",
                                    code: "hoangthihonganh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi hong anh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 211,
                                    text: "Hoàng Thị Minh Phiến",
                                    code: "hoangthiminhphien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi minh phien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 206,
                                    text: "Mai Thị Phượng",
                                    code: "maithiphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "mai thi phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 208,
                                    text: "Nguyễn Mai Quyên",
                                    code: "nguyenmaiquyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen mai quyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 209,
                                    text: "Nguyễn Thị Lý",
                                    code: "nguyenthily",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi ly",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 207,
                                    text: "Nguyễn Thị Ngọc Lý",
                                    code: "nguyenthingocly",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi ngoc ly",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 212,
                                    text: "Triệu Thị Ngọc Hà",
                                    code: "trieuthingocha",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trieu thi ngoc ha",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -55,
                            text: "Bộ phận văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 204,
                                    text: "Hoàng Thị Huyền Trang",
                                    code: "hoangthihuyentrang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi huyen trang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 203,
                                    text: "Nguyễn Thị Nhung 1989",
                                    code: "nguyenthinhung1989",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi nhung 1989",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc lam thao",
                    noSelect: false
                },
                {
                    value: -27,
                    text: "Xí nghiệp cấp nước Phù Ninh",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 459,
                            text: "Nguyễn Thị Thu Hằng",
                            code: "nguyenthithuhang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi thu hang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                224,
                                458
                            ]
                        },
                        {
                            value: -100,
                            text: "Bộ phận Bảo vệ Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 228,
                                    text: "Lê Thị Vĩnh",
                                    code: "lethivinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi vinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 227,
                                    text: "Nguyễn Văn Tư",
                                    code: "nguyenvantu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van tu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan bao ve hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -60,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 241,
                                    text: "Bùi Mạnh Hùng",
                                    code: "buimanhhung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui manh hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 239,
                                    text: "Khuất Văn Phú",
                                    code: "khuatvanphu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "khuat van phu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 240,
                                    text: "Lương Tiến Long",
                                    code: "luongtienlong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "luong tien long",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 242,
                                    text: "Nguyễn Duyên Hải",
                                    code: "nguyenduyenhai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen duyen hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 235,
                                    text: "Nguyễn Minh Châu",
                                    code: "nguyenminhchau",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen minh chau",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 234,
                                    text: "Nguyễn Thanh Trà",
                                    code: "nguyenthanhtra",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh tra",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 243,
                                    text: "Nguyễn Thị Kim Thoa",
                                    code: "nguyenthikimthoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi kim thoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 236,
                                    text: "Nguyễn Văn Tấn",
                                    code: "nguyenvantan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van tan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -102,
                            text: "Bộ phận Thi công",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 253,
                                    text: "Hà Văn Ngân",
                                    code: "havanngan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha van ngan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 251,
                                    text: "Lê Văn Hùng",
                                    code: "levanhung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le van hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 252,
                                    text: "Nguyễn Minh Đức",
                                    code: "nguyenminhduc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen minh duc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thi cong",
                            noSelect: false
                        },
                        {
                            value: -42,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 444,
                                    text: "Đặng Thị Diễm Hương",
                                    code: "dangthidiemhuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dang thi diem huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        233
                                    ]
                                },
                                {
                                    value: 445,
                                    text: "Nguyễn Thị Hải",
                                    code: "nguyenthihai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        232
                                    ]
                                },
                                {
                                    value: 446,
                                    text: "Nguyễn Thị Hòa 1985",
                                    code: "nguyenthihoa1985",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi hoa 1985",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        229
                                    ]
                                },
                                {
                                    value: 447,
                                    text: "Nguyễn Thị Thanh Nga",
                                    code: "nguyenthithanhnga",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thanh nga",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        231
                                    ]
                                },
                                {
                                    value: 448,
                                    text: "Nguyễn Thị Thu",
                                    code: "nguyenthithu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        230
                                    ]
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -59,
                            text: "Bộ phận văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 226,
                                    text: "Hoàng Hồng Nguyên",
                                    code: "hoanghongnguyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang hong nguyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 225,
                                    text: "Trần Thị Thu Trang",
                                    code: "tranthithutrang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi thu trang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        },
                        {
                            value: -61,
                            text: "Nhà máy nước Phú Mỹ",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 248,
                                    text: "Bàn Thị Tính",
                                    code: "banthitinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ban thi tinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 246,
                                    text: "Hà Thị Mai",
                                    code: "hathimai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 250,
                                    text: "Lâm Thị Hường",
                                    code: "lamthihuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "lam thi huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 247,
                                    text: "Nguyễn Minh Quyết",
                                    code: "nguyenminhquyet",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen minh quyet",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 245,
                                    text: "Nguyễn Ngọc Đạo",
                                    code: "nguyenngocdao",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc dao",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 249,
                                    text: "Nguyễn Thanh Nghị B",
                                    code: "nguyenthanhnghib",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh nghi b",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 244,
                                    text: "Trần Văn Quảng",
                                    code: "tranvanquang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran van quang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "nha may nuoc phu my",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc phu ninh",
                    noSelect: false
                },
                {
                    value: -28,
                    text: "Xí nghiệp cấp nước Phú Thọ",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 254,
                            text: "Hà Đức Mạnh",
                            code: "haducmanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha duc manh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 460,
                            text: "Hà Thị Kim Dung",
                            code: "hathikimdung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha thi kim dung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                255
                            ]
                        },
                        {
                            value: -63,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 276,
                                    text: "Đào Quang Tuấn",
                                    code: "daoquangtuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dao quang tuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 282,
                                    text: "Đoàn Thanh Hải",
                                    code: "doanthanhhai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "doan thanh hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 271,
                                    text: "Hà Văn Thơm",
                                    code: "havanthom",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha van thom",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 283,
                                    text: "Lê Văn Khoa",
                                    code: "levankhoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le van khoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 281,
                                    text: "Mai Quang Thành",
                                    code: "maiquangthanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "mai quang thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 280,
                                    text: "Nguyễn Bảo Hùng",
                                    code: "nguyenbaohung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen bao hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 275,
                                    text: "Nguyễn Ngọc Giang",
                                    code: "nguyenngocgiang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc giang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 278,
                                    text: "Nguyễn Thành Vinh",
                                    code: "nguyenthanhvinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh vinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -103,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 258,
                                    text: "Phí Thị Thanh Huệ",
                                    code: "phithithanhhue",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "phi thi thanh hue",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -65,
                            text: "Bộ phận Thi công",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 285,
                                    text: "Đặng Thanh Quỳnh",
                                    code: "dangthanhquynh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dang thanh quynh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 286,
                                    text: "Lê Quang Phúc",
                                    code: "lequangphuc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le quang phuc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 287,
                                    text: "Tưởng Thị Hương Lan",
                                    code: "tuongthihuonglan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tuong thi huong lan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thi cong",
                            noSelect: false
                        },
                        {
                            value: -64,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 264,
                                    text: "Bùi Thị Thanh Thủy",
                                    code: "buithithanhthuy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui thi thanh thuy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 263,
                                    text: "Hà Thị Hằng",
                                    code: "hathihang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi hang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 259,
                                    text: "Nguyễn Thị Bích Ngọc",
                                    code: "nguyenthibichngoc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi bich ngoc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 261,
                                    text: "Nguyễn Thị Sen",
                                    code: "nguyenthisen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi sen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 260,
                                    text: "Nguyễn Thị Thu Huyền",
                                    code: "nguyenthithuhuyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thu huyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 262,
                                    text: "Phạm Thị Như Ngọc",
                                    code: "phamthinhungoc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "pham thi nhu ngoc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -66,
                            text: "Bộ phận vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 267,
                                    text: "Cao Thị Bích Liên",
                                    code: "caothibichlien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "cao thi bich lien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 270,
                                    text: "Cao Thị Mai",
                                    code: "caothimai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "cao thi mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 268,
                                    text: "Đỗ Thị Bích Liên",
                                    code: "dothibichlien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do thi bich lien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 272,
                                    text: "Đoàn Bình Lưu",
                                    code: "doanbinhluu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "doan binh luu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 266,
                                    text: "Nguyễn Đức Thắng",
                                    code: "nguyenducthang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen duc thang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 265,
                                    text: "Nguyễn Thanh Nghị A",
                                    code: "nguyenthanhnghia",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh nghi a",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 284,
                                    text: "Nguyễn Thị Minh Phương",
                                    code: "nguyenthiminhphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi minh phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 273,
                                    text: "Nguyễn Xuân Trường",
                                    code: "nguyenxuantruong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen xuan truong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 269,
                                    text: "Vũ Mạnh Tuấn",
                                    code: "vumanhtuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu manh tuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -62,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 256,
                                    text: "Dương Mạnh Lâm",
                                    code: "duongmanhlam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "duong manh lam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 257,
                                    text: "Nguyễn Trung Kiên 1979",
                                    code: "nguyentrungkien1979",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen trung kien 1979",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc phu tho",
                    noSelect: false
                },
                {
                    value: -32,
                    text: "Xí nghiệp cấp nước Tam Nông",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 359,
                            text: "Dương Hồng Sơn",
                            code: "duonghongson",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "duong hong son",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -70,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 374,
                                    text: "Đoàn Quang Minh",
                                    code: "doanquangminh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "doan quang minh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 373,
                                    text: "Hà Văn Nghi",
                                    code: "havannghi",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha van nghi",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 371,
                                    text: "Lưu Hữu Thành",
                                    code: "luuhuuthanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "luu huu thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 369,
                                    text: "Nguyễn Tiến Anh",
                                    code: "nguyentienanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen tien anh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 372,
                                    text: "Nguyễn Văn Khoa",
                                    code: "nguyenvankhoa",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van khoa",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 370,
                                    text: "Trần Trung Dũng",
                                    code: "trantrungdung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran trung dung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -104,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 362,
                                    text: "Nguyễn Thị Hồng Vân",
                                    code: "nguyenthihongvan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi hong van",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -68,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 363,
                                    text: "Chu Thị Thanh Tâm",
                                    code: "chuthithanhtam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "chu thi thanh tam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 364,
                                    text: "Nguyễn Thị Lan Hương 1992",
                                    code: "nguyenthilanhuong1992",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi lan huong 1992",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -71,
                            text: "Bộ phận vận hành",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 368,
                                    text: "Bùi Văn Đăng",
                                    code: "buivandang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui van dang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 366,
                                    text: "Dương Văn Định",
                                    code: "duongvandinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "duong van dinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 367,
                                    text: "Hà Đức Duy",
                                    code: "haducduy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha duc duy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 365,
                                    text: "Nguyễn Thị Anh",
                                    code: "nguyenthianh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi anh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh",
                            noSelect: false
                        },
                        {
                            value: -67,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 361,
                                    text: "Nguyễn Thị Minh Đoan",
                                    code: "nguyenthiminhdoan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi minh doan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 360,
                                    text: "Trần Thanh Hải",
                                    code: "tranthanhhai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thanh hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc tam nong",
                    noSelect: false
                },
                {
                    value: -36,
                    text: "Xí nghiệp cấp nước Tân Sơn",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 465,
                            text: "Hoàng Duy Hiển",
                            code: "hoangduyhien",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang duy hien",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                398
                            ]
                        },
                        {
                            value: -75,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 405,
                                    text: "Hà Hữu Vịnh",
                                    code: "hahuuvinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha huu vinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 406,
                                    text: "Nguyễn Xuân Thọ",
                                    code: "nguyenxuantho",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen xuan tho",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -73,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 402,
                                    text: "Bàn Văn Thuận",
                                    code: "banvanthuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ban van thuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 399,
                                    text: "Hà Thị Thu Hiền",
                                    code: "hathithuhien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi thu hien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 400,
                                    text: "Trần Thị Thảo",
                                    code: "tranthithao",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi thao",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -74,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 475,
                                    text: "Châu Hiền Nương",
                                    code: "chauhiennuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "chau hien nuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        442
                                    ]
                                },
                                {
                                    value: 404,
                                    text: "Hà Hồng Quân",
                                    code: "hahongquan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha hong quan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 403,
                                    text: "Hà Minh Thượng",
                                    code: "haminhthuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha minh thuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 401,
                                    text: "Hoàng Thị Thanh Xuân",
                                    code: "hoangthithanhxuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi thanh xuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -72,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 165,
                                    text: "Nguyễn Cảnh Tùng",
                                    code: "nguyencanhtung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen canh tung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc tan son",
                    noSelect: false
                },
                {
                    value: -29,
                    text: "Xí nghiệp cấp nước Thanh Ba",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 288,
                            text: "Nguyễn Văn Thủy",
                            code: "nguyenvanthuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen van thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -78,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 309,
                                    text: "Bùi Trọng Huân",
                                    code: "buitronghuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui trong huan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 306,
                                    text: "Hà Ngọc Hồng",
                                    code: "hangochong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha ngoc hong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 307,
                                    text: "Hồ Đức Thiện",
                                    code: "hoducthien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ho duc thien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 308,
                                    text: "Nguyễn Quốc Việt",
                                    code: "nguyenquocviet",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen quoc viet",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 277,
                                    text: "Triệu Huy Hùng",
                                    code: "trieuhuyhung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trieu huy hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -105,
                            text: "Bộ phận Hành chính bảo vệ",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 291,
                                    text: "Lê Quang Chung",
                                    code: "lequangchung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le quang chung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 290,
                                    text: "Nguyễn Thị Thanh Loan",
                                    code: "nguyenthithanhloan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thanh loan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh bao ve",
                            noSelect: false
                        },
                        {
                            value: -77,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 293,
                                    text: "Đỗ Thị Quỳnh Mai",
                                    code: "dothiquynhmai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do thi quynh mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 292,
                                    text: "Lê Thị Bình",
                                    code: "lethibinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi binh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 294,
                                    text: "Ngô Thị Minh Phương",
                                    code: "ngothiminhphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo thi minh phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -79,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 295,
                                    text: "Đỗ Đức Thống",
                                    code: "doducthong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do duc thong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 302,
                                    text: "Đoàn Ngọc Minh",
                                    code: "doanngocminh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "doan ngoc minh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 303,
                                    text: "Lê Thị Quỳnh Phương",
                                    code: "lethiquynhphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi quynh phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 300,
                                    text: "Mai Xuân Thắng",
                                    code: "maixuanthang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "mai xuan thang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 301,
                                    text: "Nguyễn Anh Đức",
                                    code: "nguyenanhduc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen anh duc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 457,
                                    text: "Nguyễn Đăng Vịnh",
                                    code: "nguyendangvinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen dang vinh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        297
                                    ]
                                },
                                {
                                    value: 456,
                                    text: "Nguyễn Đình Tiến",
                                    code: "nguyendinhtien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen dinh tien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: [
                                        304
                                    ]
                                },
                                {
                                    value: 299,
                                    text: "Phạm Quang Ngọc",
                                    code: "phamquangngoc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "pham quang ngoc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -76,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 289,
                                    text: "Hà Văn Trọng",
                                    code: "havantrong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha van trong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc thanh ba",
                    noSelect: false
                },
                {
                    value: -34,
                    text: "Xí nghiệp cấp nước Thanh Sơn",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 385,
                            text: "Phí Đức Cường",
                            code: "phiduccuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "phi duc cuong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -81,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 394,
                                    text: "Hà Duy Khánh",
                                    code: "haduykhanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha duy khanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 395,
                                    text: "Lê Sơn",
                                    code: "leson",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le son",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -80,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 388,
                                    text: "Trần Thị Hường",
                                    code: "tranthihuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 386,
                                    text: "Vũ Thị Thanh Tâm",
                                    code: "vuthithanhtam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu thi thanh tam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -82,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 391,
                                    text: "Bùi Xuân Hoàng",
                                    code: "buixuanhoang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui xuan hoang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 387,
                                    text: "Đặng Thị Hà Trang",
                                    code: "dangthihatrang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dang thi ha trang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 392,
                                    text: "Lê Đức Quân",
                                    code: "leducquan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le duc quan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 390,
                                    text: "Lê Mạnh Tuấn",
                                    code: "lemanhtuan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le manh tuan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 393,
                                    text: "Trần Minh Đông",
                                    code: "tranminhdong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran minh dong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -35,
                            text: "Nhà máy  nước Tề Lễ",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 396,
                                    text: "Hà Thanh Sâm",
                                    code: "hathanhsam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thanh sam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 397,
                                    text: "Hoàng Chung Thành",
                                    code: "hoangchungthanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang chung thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "nha may  nuoc te le",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc thanh son",
                    noSelect: false
                },
                {
                    value: -31,
                    text: "Xí nghiệp cấp nước Thanh Thủy",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 337,
                            text: "Phạm Đức Duy",
                            code: "phamducduy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "pham duc duy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -86,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 355,
                                    text: "Đỗ Xuân Sơn",
                                    code: "doxuanson",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do xuan son",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 98,
                                    text: "Nguyễn Hải Thu",
                                    code: "nguyenhaithu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen hai thu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 354,
                                    text: "Nguyễn Ngọc Hải",
                                    code: "nguyenngochai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc hai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 94,
                                    text: "Nguyễn Thế Quyền",
                                    code: "nguyenthequyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen the quyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 353,
                                    text: "Trần Văn Long",
                                    code: "tranvanlong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran van long",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 356,
                                    text: "Triệu Ngọc Hà 1988",
                                    code: "trieungocha1988",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trieu ngoc ha 1988",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 100,
                                    text: "Vũ Quang Tam",
                                    code: "vuquangtam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu quang tam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -112,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 343,
                                    text: "Nguyễn Thị Loan",
                                    code: "nguyenthiloan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi loan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -85,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 344,
                                    text: "Cấn Thị Ngọc Ánh",
                                    code: "canthingocanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "can thi ngoc anh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 342,
                                    text: "Đinh Thùy Linh",
                                    code: "dinhthuylinh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dinh thuy linh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 341,
                                    text: "Nguyễn Kim Huệ",
                                    code: "nguyenkimhue",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen kim hue",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -87,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 346,
                                    text: "Đỗ Anh Phương",
                                    code: "doanhphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "do anh phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 349,
                                    text: "Hà Thị Hoa Mai",
                                    code: "hathihoamai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi hoa mai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 345,
                                    text: "Hà Thị Thu Huyền",
                                    code: "hathithuhuyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi thu huyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 350,
                                    text: "Hoàng Thị Hương",
                                    code: "hoangthihuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 351,
                                    text: "Lê Thị Hạnh",
                                    code: "lethihanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi hanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 352,
                                    text: "Ngô Thu Hường",
                                    code: "ngothuhuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo thu huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 348,
                                    text: "Nguyễn Đình Tụ",
                                    code: "nguyendinhtu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen dinh tu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 347,
                                    text: "Trần Minh Nam",
                                    code: "tranminhnam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran minh nam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        },
                        {
                            value: -84,
                            text: "Bộ phận Văn phòng",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 340,
                                    text: "Nguyễn Thị Thanh",
                                    code: "nguyenthithanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 338,
                                    text: "Thiều Mạnh Hùng",
                                    code: "thieumanhhung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "thieu manh hung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van phong",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc thanh thuy",
                    noSelect: false
                },
                {
                    value: -38,
                    text: "Xí nghiệp cấp nước Trung Nghĩa",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 415,
                            text: "Tạ Quang Trung",
                            code: "taquangtrung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta quang trung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -89,
                            text: "Bộ phận CTTTT",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 428,
                                    text: "Đặng Hồng Khanh",
                                    code: "danghongkhanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dang hong khanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 429,
                                    text: "Đinh Tiến Dũng",
                                    code: "dinhtiendung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dinh tien dung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 427,
                                    text: "Hà Hồng Son",
                                    code: "hahongson",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha hong son",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 430,
                                    text: "Nguyễn Thành Công",
                                    code: "nguyenthanhcong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh cong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 426,
                                    text: "Nguyễn Thành Thiện",
                                    code: "nguyenthanhthien",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thanh thien",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan ctttt",
                            noSelect: false
                        },
                        {
                            value: -91,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 419,
                                    text: "Đào Thị Hương",
                                    code: "daothihuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "dao thi huong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 417,
                                    text: "Lỗ Thị Kim Hằng",
                                    code: "lothikimhang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "lo thi kim hang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 418,
                                    text: "Nguyễn Thị Phượng",
                                    code: "nguyenthiphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 416,
                                    text: "Trần Thị Mai Lương",
                                    code: "tranthimailuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran thi mai luong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -90,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 161,
                                    text: "Cao Duy Cường",
                                    code: "caoduycuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "cao duy cuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 425,
                                    text: "Lê Thị Minh Thoan",
                                    code: "lethiminhthoan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thi minh thoan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 424,
                                    text: "Nguyễn Ngọc Tấn",
                                    code: "nguyenngoctan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc tan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 420,
                                    text: "Nguyễn Thị Hồng Phương",
                                    code: "nguyenthihongphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi hong phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 421,
                                    text: "Nguyễn Tiến Minh",
                                    code: "nguyentienminh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen tien minh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 422,
                                    text: "Nguyễn Văn Ái",
                                    code: "nguyenvanai",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van ai",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 423,
                                    text: "Nguyễn Văn Thức",
                                    code: "nguyenvanthuc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van thuc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc trung nghia",
                    noSelect: false
                },
                {
                    value: -37,
                    text: "Xí nghiệp cấp nước Yên Lập",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 407,
                            text: "Nguyễn Đức Phú",
                            code: "nguyenducphu",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen duc phu",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -92,
                            text: "Bộ phận Thu ngân",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 408,
                                    text: "Hà Thị Hải Đăng",
                                    code: "hathihaidang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ha thi hai dang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan thu ngan",
                            noSelect: false
                        },
                        {
                            value: -93,
                            text: "Bộ phận Vận hành xử lý",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 414,
                                    text: "Bùi Thanh Liêm",
                                    code: "buithanhliem",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "bui thanh liem",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 411,
                                    text: "Hoàng Văn Minh",
                                    code: "hoangvanminh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang van minh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 409,
                                    text: "Nguyễn Minh Hiếu",
                                    code: "nguyenminhhieu",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen minh hieu",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 410,
                                    text: "Nguyễn Thị Tuyết Nhung",
                                    code: "nguyenthituyetnhung",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi tuyet nhung",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 412,
                                    text: "Trần Hải Liêm",
                                    code: "tranhailiem",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran hai liem",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 413,
                                    text: "Triệu Đức Lâm",
                                    code: "trieuduclam",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trieu duc lam",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh xu ly",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cap nuoc yen lap",
                    noSelect: false
                },
                {
                    value: -24,
                    text: "Xí nghiệp công nghiệp Việt Trì",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 179,
                            text: "Lâm Văn Huỳnh",
                            code: "lamvanhuynh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "lam van huynh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -95,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 181,
                                    text: "Vũ Thanh Huyền",
                                    code: "vuthanhhuyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu thanh huyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -96,
                            text: "Bộ phận Vận hành",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 185,
                                    text: "Doãn Thị Thành",
                                    code: "doanthithanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "doan thi thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 182,
                                    text: "Lê Việt Thương",
                                    code: "levietthuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le viet thuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 184,
                                    text: "Ngô Xuân Quyết",
                                    code: "ngoxuanquyet",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo xuan quyet",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 180,
                                    text: "Nguyễn An Thọ",
                                    code: "nguyenantho",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen an tho",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 183,
                                    text: "Nguyễn Thị Thanh Thủy",
                                    code: "nguyenthithanhthuy1984",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi thanh thuy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan van hanh",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep cong nghiep viet tri",
                    noSelect: false
                },
                {
                    value: -22,
                    text: "Xí nghiệp nước sạch Việt Trì",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 151,
                            text: "Nguyễn Hải Trung",
                            code: "nguyenhaitrung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen hai trung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: -110,
                            text: "Bộ phận Hành chính",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 152,
                                    text: "Lỗ Thị Thúy",
                                    code: "lothithuy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "lo thi thuy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 178,
                                    text: "Phùng Thị Nguyên",
                                    code: "phungthinguyen",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "phung thi nguyen",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 358,
                                    text: "Trần Huy Cường",
                                    code: "tranhuycuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "tran huy cuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan hanh chinh",
                            noSelect: false
                        },
                        {
                            value: -98,
                            text: "Bộ phận Trung tâm điều khiển",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 157,
                                    text: "Cao Kim Quốc",
                                    code: "caokimquoc",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "cao kim quoc",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 156,
                                    text: "Hoàng Thị Tuyết Ngà",
                                    code: "hoangthituyetnga",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi tuyet nga",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 159,
                                    text: "Khương Tuấn Phương",
                                    code: "khuongtuanphuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "khuong tuan phuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 155,
                                    text: "Lê Thành Long",
                                    code: "lethanhlong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "le thanh long",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 158,
                                    text: "Ngô Văn Châm",
                                    code: "ngovancham",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "ngo van cham",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 162,
                                    text: "Nguyễn Thị Huệ",
                                    code: "nguyenthihue",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi hue",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 153,
                                    text: "Nguyễn Văn Phong",
                                    code: "nguyenvanphong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen van phong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 160,
                                    text: "Nguyễn Việt Cường",
                                    code: "nguyenvietcuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen viet cuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 154,
                                    text: "Vũ Thị Phương Thúy",
                                    code: "vuthiphuongthuy",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu thi phuong thuy",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "bo phan trung tam dieu khien",
                            noSelect: false
                        },
                        {
                            value: -23,
                            text: "Nhà máy nước Phong Châu",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 173,
                                    text: "Hán Thị Thu Hằng",
                                    code: "hanthithuhang",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "han thi thu hang",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 170,
                                    text: "Kiều Thị Thanh",
                                    code: "kieuthithanh",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "kieu thi thanh",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 175,
                                    text: "Nguyễn Ngọc Quế",
                                    code: "nguyenngocque",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc que",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 176,
                                    text: "Nguyễn Ngọc Sơn",
                                    code: "nguyenngocson",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen ngoc son",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 177,
                                    text: "Nguyễn Thị Châu",
                                    code: "nguyenthichau",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi chau",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 174,
                                    text: "Nguyễn Thị Lan Hương 1982",
                                    code: "nguyenthilanhuong1982",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi lan huong 1982",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 172,
                                    text: "Nguyễn Thị Nguyệt",
                                    code: "nguyenthinguyet",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi nguyet",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 171,
                                    text: "Triệu Ngọc Hà",
                                    code: "trieungocha",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "trieu ngoc ha",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "nha may nuoc phong chau",
                            noSelect: false
                        },
                        {
                            value: -111,
                            text: "Tăng áp Lâm Thao",
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-folder-account"
                                ]
                            },
                            items: [
                                {
                                    value: 168,
                                    text: "Hoàng Thị Tuyết",
                                    code: "hoangthituyet",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "hoang thi tuyet",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 164,
                                    text: "Nguyễn Khắc Luật",
                                    code: "nguyenkhacluat",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen khac luat",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 169,
                                    text: "Nguyễn Thị Kim Ngân",
                                    code: "nguyenthikimngan",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi kim ngan",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 166,
                                    text: "Nguyễn Thị Nguyệt 83",
                                    code: "nguyenthinguyet83",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "nguyen thi nguyet 83",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                },
                                {
                                    value: 167,
                                    text: "Vũ Thị Thanh Thường",
                                    code: "vuthithanhthuong",
                                    isLeaf: true,
                                    icon: {
                                        tag: "span",
                                        class: [
                                            "mdi",
                                            "mdi-account"
                                        ]
                                    },
                                    sortText: "vu thi thanh thuong",
                                    noView: false,
                                    noSelect: false,
                                    fallbackValues: []
                                }
                            ],
                            sortText: "tang ap lam thao",
                            noSelect: false
                        }
                    ],
                    sortText: "xi nghiep nuoc sach viet tri",
                    noSelect: false
                },
                {
                    value: -25,
                    text: "Xí nghiệp xây lắp và sửa chữa",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 191,
                            text: "Đỗ Đại Toàn",
                            code: "dodaitoan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do dai toan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 192,
                            text: "Đỗ Hồng Thái",
                            code: "dohongthai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "do hong thai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 198,
                            text: "Hoàng Thị Ánh Nguyệt",
                            code: "hoangthianhnguyet",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang thi anh nguyet",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 189,
                            text: "Hoàng Thị Hồng Thắm",
                            code: "hoangthihongtham",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang thi hong tham",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 188,
                            text: "Hoàng Thị Thu Hương",
                            code: "hoangthithuhuong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "hoang thi thu huong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 186,
                            text: "Kim Văn Hùng",
                            code: "kimvanhung1971",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "kim van hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 193,
                            text: "Lê Phương Đông",
                            code: "lephuongdong",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le phuong dong",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 199,
                            text: "Lê Thị Thanh Thúy",
                            code: "lethithanhthuy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le thi thanh thuy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 200,
                            text: "Lê Xuân Chiến",
                            code: "lexuanchien",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "le xuan chien",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 194,
                            text: "Nguyễn Đăng Sinh",
                            code: "nguyendangsinh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen dang sinh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 197,
                            text: "Nguyễn Kim Thành",
                            code: "nguyenkimthanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen kim thanh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 196,
                            text: "Nguyễn Mạnh Hùng",
                            code: "nguyenmanhhung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen manh hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 195,
                            text: "Nguyễn Thế Hùng",
                            code: "nguyenthehung",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen the hung",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 187,
                            text: "Nguyễn Thị Kiều Anh",
                            code: "nguyenthikieuanh",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi kieu anh",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 190,
                            text: "Nguyễn Tiến Dũng 1975",
                            code: "nguyentiendung1975",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen tien dung 1975",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "xi nghiep xay lap va sua chua",
                    noSelect: false
                },
                {
                    value: -14,
                    text: "Xưởng cơ điện",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 110,
                            text: "Nguyễn Hồng Quang",
                            code: "nguyenhongquang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen hong quang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 464,
                            text: "Nguyễn Quốc Huy 1988",
                            code: "nguyenquochuy1988",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen quoc huy 1988",
                            noView: false,
                            noSelect: false,
                            fallbackValues: [
                                109
                            ]
                        },
                        {
                            value: 112,
                            text: "Nguyễn Thành Công 1981",
                            code: "nguyenthanhcong1981",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thanh cong 1981",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "xuong co dien",
                    noSelect: false
                },
                {
                    value: -20,
                    text: "Xưởng nước tinh khiết",
                    icon: {
                        tag: "span",
                        class: [
                            "mdi",
                            "mdi-folder-account"
                        ]
                    },
                    items: [
                        {
                            value: 143,
                            text: "Giang Mạnh Quang",
                            code: "giangmanhquang",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "giang manh quang",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 142,
                            text: "Hà Thị Nguyện",
                            code: "hathinguyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ha thi nguyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 139,
                            text: "Nguyễn Thị Phương Thảo",
                            code: "nguyenthiphuongthao",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "nguyen thi phuong thao",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 141,
                            text: "Tạ Thị Hồng Hải",
                            code: "tathihonghai",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "ta thi hong hai",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 138,
                            text: "Trần Anh Tuấn",
                            code: "trananhtuan",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran anh tuan",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 137,
                            text: "Trần Thị Kim Quý",
                            code: "tranthikimquy",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thi kim quy",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        },
                        {
                            value: 140,
                            text: "Trần Thị Thanh Huyền",
                            code: "tranthithanhhuyen",
                            isLeaf: true,
                            icon: {
                                tag: "span",
                                class: [
                                    "mdi",
                                    "mdi-account"
                                ]
                            },
                            sortText: "tran thi thanh huyen",
                            noView: false,
                            noSelect: false,
                            fallbackValues: []
                        }
                    ],
                    sortText: "xuong nuoc tinh khiet",
                    noSelect: false
                }
            ],
            sortText: "cong ty co phan cap nuoc phu tho",
            noSelect: false
        }
    ];

    var div = absol._({
            style:{
                zIndex: 99999,
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                boxSizing: "border-box",
                backgroundColor: "white",
                padding: "10px",
                overflow: "auto"
            }
        }
    ).addTo(document.body);
    var __ = (o) => {
        return absol._(o).addTo(div);
    }

    var _ = absol._;

    __({
        tag:'multichecktreemenu',
        props:{
            leafOnly: true,
            items: items,
            values:[334, 335, 336]
        }
    })

}

testMenu();