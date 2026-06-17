import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Consultation Data Directory & Persistence
  const DB_FILE = path.join(process.cwd(), "consultations.json");

  interface Consultation {
    id: string;
    institutionName: string;
    contactName: string;
    phoneNumber: string;
    brief: string;
    status: "신규" | "상담중" | "완료";
    createdAt: string;
  }

  // Pre-seed some realistic initial consultations if the file doesn't exist
  function loadConsultations(): Consultation[] {
    try {
      if (fs.existsSync(DB_FILE)) {
        const data = fs.readFileSync(DB_FILE, "utf-8");
        return JSON.parse(data);
      }
    } catch (e) {
      console.error("Error reading database file, using empty default:", e);
    }

    const defaultData: Consultation[] = [
      {
        id: "1",
        institutionName: "봄날 프리미엄 요양원",
        contactName: "한지선 원장",
        phoneNumber: "010-3882-9012",
        brief: "오픈한 지 2달 되었는데 온라인 입소 문의가 거의 없습니다. 블로그 대행과 미디어 촬영 패키지 단가 문의드립니다.",
        status: "신규",
        createdAt: "2026-05-25T02:11:15.000Z",
      },
      {
        id: "2",
        institutionName: "참사랑 데이케어센터 일산점",
        contactName: "강창우 대표",
        phoneNumber: "010-8911-4552",
        brief: "현재 일반 하청 대행사에 블로그 마케팅을 맡기고 있으나 효과가 미비합니다. 장기요양전문 컨설팅으로 변경하고 싶습니다.",
        status: "상담중",
        createdAt: "2026-05-24T10:45:00.000Z",
      },
      {
        id: "3",
        institutionName: "실버채움 노인복지센터",
        contactName: "권옥순 센터장",
        phoneNumber: "010-3334-1290",
        brief: "홈페이지 리뉴얼 제작 견적과 네이버 스마트플레이스(지도마케팅) 최적화 비용을 알고 싶습니다. 경기 용인 지역입니다.",
        status: "완료",
        createdAt: "2026-05-22T08:30:00.000Z",
      }
    ];

    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultData, null, 2), "utf-8");
    } catch (e) {
      console.error("Failed to write initial DB", e);
    }
    return defaultData;
  }

  function saveConsultations(data: Consultation[]) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (e) {
      console.error("Error writing to database file", e);
    }
  }

  // API Routes
  app.get("/api/consultations", (req, res) => {
    try {
      const list = loadConsultations();
      res.json(list);
    } catch (error) {
      res.status(500).json({ error: "Failed to load consultations" });
    }
  });

  app.post("/api/consultations", (req, res) => {
    try {
      const { institutionName, contactName, phoneNumber, brief } = req.body;
      if (!institutionName || !contactName || !phoneNumber) {
        return res.status(400).json({ error: "기관명, 담당자명, 연락처는 필수 항목입니다." });
      }

      const list = loadConsultations();
      const newConsultation: Consultation = {
        id: Date.now().toString(),
        institutionName,
        contactName,
        phoneNumber,
        brief: brief || "",
        status: "신규",
        createdAt: new Date().toISOString(),
      };

      list.unshift(newConsultation);
      saveConsultations(list);
      res.status(201).json(newConsultation);
    } catch (error) {
      res.status(500).json({ error: "정상적으로 처리되지 않았습니다. 잠시 후 다시 시도해주세요." });
    }
  });

  app.patch("/api/consultations/:id", (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "상태(status) 값은 필수 항목입니다." });
      }

      const list = loadConsultations();
      const item = list.find((c) => c.id === id);
      if (!item) {
        return res.status(404).json({ error: "해당 신청 내역을 찾을 수 없습니다." });
      }

      item.status = status;
      saveConsultations(list);
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "상태 수정 중 오류가 발생했습니다." });
    }
  });

  app.delete("/api/consultations/:id", (req, res) => {
    try {
      const { id } = req.params;
      const list = loadConsultations();
      const filtered = list.filter((c) => c.id !== id);
      if (filtered.length === list.length) {
        return res.status(404).json({ error: "삭제할 신청 내역을 찾을 수 없습니다." });
      }
      saveConsultations(filtered);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "삭제 중 오류가 발생했습니다." });
    }
  });

  // Serve input_file_*.png directly from the workspace root directory
  app.get("/input_file_:num.png", (req, res) => {
    try {
      const num = req.params.num;
      const filePath = path.join(process.cwd(), `input_file_${num}.png`);
      if (fs.existsSync(filePath)) {
        res.sendFile(filePath);
      } else {
        res.status(404).send("File not found");
      }
    } catch (error) {
      res.status(500).send("Error serving file");
    }
  });

  // Serve /src/assets/images statically for dynamic local image paths
  app.use("/src/assets/images", express.static(path.join(process.cwd(), "src/assets/images")));

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

startServer();
