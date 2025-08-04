"use client"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Thermometer,
  Activity,
  Weight,
  Pill,
  Clock,
  AlertTriangle,
  Calendar,
  User,
  TrendingUp,
  Shield,
  Bell,
} from "lucide-react"

export default function HealthcareDashboard() {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: "Paracetamol",
      dosage: "500mg",
      frequency: "ทุก 6 ชม. หลังอาหาร",
      status: "taken",
      nextDose: "14:00",
      startDate: "1 ก.ค. 2024",
      endDate: "5 ก.ค. 2024",
      indication: "ปวดหัว, ไข้",
    },
    {
      id: 2,
      name: "Amoxicillin",
      dosage: "250mg",
      frequency: "ทุก 8 ชม.",
      status: "missed",
      nextDose: "16:00",
      startDate: "2 ก.ค. 2024",
      endDate: "9 ก.ค. 2024",
      indication: "การติดเชื้อ",
    },
    {
      id: 3,
      name: "Omeprazole",
      dosage: "20mg",
      frequency: "วันละ 1 ครั้ง ก่อนอาหาร",
      status: "pending",
      nextDose: "08:00",
      startDate: "1 ก.ค. 2024",
      endDate: "14 ก.ค. 2024",
      indication: "กรดไหลย้อน",
    },
  ])

  const vitalSigns = {
    heartRate: { value: 72, unit: "bpm", status: "normal", range: "60-100" },
    bloodPressure: { systolic: 120, diastolic: 80, unit: "mmHg", status: "normal" },
    temperature: { value: 36.8, unit: "°C", status: "normal", range: "36.1-37.2" },
    bmi: { value: 22.5, status: "normal", category: "น้ำหนักปกติ" },
  }

  const safetyAlerts = [
    {
      type: "warning",
      drug: "Paracetamol",
      message: "อาการข้างเคียง: ง่วง, เวียนหัว, ผื่น",
      severity: "medium",
    },
    {
      type: "danger",
      drug: "Amoxicillin",
      message: "ห้ามใช้ร่วมกับ: ยากลุ่ม NSAIDs, ยาลดกรด",
      severity: "high",
    },
    {
      type: "info",
      drug: "Omeprazole",
      message: "ห้ามหยุดยาเอง ต้องใช้ต่อเนื่องจนครบ",
      severity: "low",
    },
  ]

  const toggleMedicationStatus = (id: number) => {
    setMedications((prev) =>
      prev.map((med) => (med.id === id ? { ...med, status: med.status === "taken" ? "pending" : "taken" } : med)),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600"
      case "warning":
        return "text-yellow-600"
      case "danger":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "taken":
        return <Badge className="bg-green-100 text-green-800">✅ กินแล้ว</Badge>
      case "missed":
        return <Badge className="bg-red-100 text-red-800">❌ ลืมกิน</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">⏳ รอกิน</Badge>
      default:
        return <Badge variant="secondary">ไม่ทราบ</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center justify-center gap-3">
            <Heart className="text-red-500" />
            Healthcare Smart Dashboard
            <Shield className="text-blue-500" />
          </h1>
          <p className="text-lg text-gray-600">แดชบอร์ดจำลองเพื่อการเรียนรู้ด้านสุขภาพและการใช้ยา</p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              วิเคราะห์สุขภาพ
            </TabsTrigger>
            <TabsTrigger value="medication" className="flex items-center gap-2">
              <Pill className="w-4 h-4" />
              ติดตามยา
            </TabsTrigger>
            <TabsTrigger value="safety" className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              คำเตือนความปลอดภัย
            </TabsTrigger>
          </TabsList>

          {/* Zone 1: Health Overview */}
          <TabsContent value="overview" className="space-y-6">
            <Card className="border-2 border-green-200 bg-green-50">
              <CardHeader>
                <CardTitle className="text-2xl text-green-800 flex items-center gap-2">
                  <TrendingUp className="text-green-600" />🟢 Health Overview Zone - วิเคราะห์สุขภาพพื้นฐาน
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Heart Rate */}
                  <Card className="bg-white shadow-lg">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Heart className="w-5 h-5 text-red-500" />
                        ชีพจร (Heart Rate)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-red-600">{vitalSigns.heartRate.value}</div>
                      <div className="text-sm text-gray-500">{vitalSigns.heartRate.unit}</div>
                      <div className="text-xs text-gray-400 mt-1">ปกติ: {vitalSigns.heartRate.range}</div>
                      <Badge className="mt-2 bg-green-100 text-green-800">ปกติ</Badge>
                    </CardContent>
                  </Card>

                  {/* Blood Pressure */}
                  <Card className="bg-white shadow-lg">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Activity className="w-5 h-5 text-blue-500" />
                        ความดันโลหิต (BP)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-blue-600">
                        {vitalSigns.bloodPressure.systolic}/{vitalSigns.bloodPressure.diastolic}
                      </div>
                      <div className="text-sm text-gray-500">{vitalSigns.bloodPressure.unit}</div>
                      <div className="text-xs text-gray-400 mt-1">ปกติ: {"<120/80"}</div>
                      <Badge className="mt-2 bg-green-100 text-green-800">ปกติ</Badge>
                    </CardContent>
                  </Card>

                  {/* Temperature */}
                  <Card className="bg-white shadow-lg">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Thermometer className="w-5 h-5 text-orange-500" />
                        อุณหภูมิร่างกาย
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-orange-600">{vitalSigns.temperature.value}</div>
                      <div className="text-sm text-gray-500">{vitalSigns.temperature.unit}</div>
                      <div className="text-xs text-gray-400 mt-1">ปกติ: {vitalSigns.temperature.range}</div>
                      <Badge className="mt-2 bg-green-100 text-green-800">ปกติ</Badge>
                    </CardContent>
                  </Card>

                  {/* BMI */}
                  <Card className="bg-white shadow-lg">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Weight className="w-5 h-5 text-purple-500" />
                        BMI
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-purple-600">{vitalSigns.bmi.value}</div>
                      <div className="text-sm text-gray-500">kg/m²</div>
                      <div className="text-xs text-gray-400 mt-1">{vitalSigns.bmi.category}</div>
                      <Badge className="mt-2 bg-green-100 text-green-800">ปกติ</Badge>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">🧠 หมายเหตุการวิเคราะห์</h3>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• ค่าสัญญาณชีพทั้งหมดอยู่ในเกณฑ์ปกติ</li>
                    <li>• ไม่พบความผิดปกติที่ต้องเฝ้าระวัง</li>
                    <li>• แนะนำติดตามต่อเนื่องและรักษาสุขภาพให้ดี</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Zone 2: Medication Tracker */}
          <TabsContent value="medication" className="space-y-6">
            <Card className="border-2 border-yellow-200 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-2xl text-yellow-800 flex items-center gap-2">
                  <Pill className="text-yellow-600" />🟡 Medication Tracker Zone - ติดตามการใช้ยา
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {medications.map((med) => (
                    <Card key={med.id} className="bg-white shadow-lg">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <Pill className="w-6 h-6 text-blue-500" />
                              <h3 className="text-xl font-semibold text-gray-800">{med.name}</h3>
                              <span className="text-lg text-gray-600">({med.dosage})</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                              <div>
                                <div className="flex items-center gap-2 text-gray-600 mb-1">
                                  <Clock className="w-4 h-4" />
                                  เวลาใช้ยา
                                </div>
                                <div className="font-medium">{med.frequency}</div>
                              </div>

                              <div>
                                <div className="flex items-center gap-2 text-gray-600 mb-1">
                                  <Bell className="w-4 h-4" />
                                  ครั้งต่อไป
                                </div>
                                <div className="font-medium">{med.nextDose}</div>
                              </div>

                              <div>
                                <div className="flex items-center gap-2 text-gray-600 mb-1">
                                  <Calendar className="w-4 h-4" />
                                  ระยะเวลา
                                </div>
                                <div className="font-medium">
                                  {med.startDate} - {med.endDate}
                                </div>
                              </div>

                              <div>
                                <div className="flex items-center gap-2 text-gray-600 mb-1">
                                  <User className="w-4 h-4" />
                                  อาการ
                                </div>
                                <div className="font-medium">{med.indication}</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-3">
                            {getStatusBadge(med.status)}
                            <Button
                              size="sm"
                              variant={med.status === "taken" ? "secondary" : "default"}
                              onClick={() => toggleMedicationStatus(med.id)}
                              className="min-w-[100px]"
                            >
                              {med.status === "taken" ? "ยกเลิก" : "กินยาแล้ว"}
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
                  <h3 className="font-semibold text-yellow-800 mb-2">📌 หมายเหตุสำคัญ</h3>
                  <ul className="text-sm text-yellow-700 space-y-1">
                    <li>• ห้ามหยุดยาเองโดยไม่ปรึกษาแพทย์</li>
                    <li>• ใช้ยาให้ครบตามที่แพทย์สั่ง</li>
                    <li>• หากลืมกินยา ให้กินทันทีที่นึกได้ (ยกเว้นใกล้เวลาครั้งต่อไป)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Zone 3: Drug Safety Alerts */}
          <TabsContent value="safety" className="space-y-6">
            <Card className="border-2 border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-2xl text-red-800 flex items-center gap-2">
                  <AlertTriangle className="text-red-600" />🔴 Drug Safety Alert Zone - คำเตือนความปลอดภัย
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {safetyAlerts.map((alert, index) => (
                    <Alert
                      key={index}
                      className={`border-l-4 ${
                        alert.severity === "high"
                          ? "border-red-500 bg-red-50"
                          : alert.severity === "medium"
                            ? "border-yellow-500 bg-yellow-50"
                            : "border-blue-500 bg-blue-50"
                      }`}
                    >
                      <AlertTriangle
                        className={`h-4 w-4 ${
                          alert.severity === "high"
                            ? "text-red-500"
                            : alert.severity === "medium"
                              ? "text-yellow-500"
                              : "text-blue-500"
                        }`}
                      />
                      <AlertDescription>
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="font-semibold text-gray-800 mb-1">{alert.drug}</div>
                            <div className="text-gray-700">{alert.message}</div>
                          </div>
                          <Badge
                            variant={
                              alert.severity === "high"
                                ? "destructive"
                                : alert.severity === "medium"
                                  ? "secondary"
                                  : "default"
                            }
                          >
                            {alert.severity === "high" ? "⛔ สูง" : alert.severity === "medium" ? "⚠️ ปานกลาง" : "📌 ต่ำ"}
                          </Badge>
                        </div>
                      </AlertDescription>
                    </Alert>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="bg-red-100 border-red-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-red-800 flex items-center gap-2">⚠️ อาการข้างเคียง</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-red-700">
                      <ul className="space-y-1">
                        <li>• ง่วงนอน</li>
                        <li>• เวียนหัว</li>
                        <li>• ผื่นคัน</li>
                        <li>• คลื่นไส้</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-orange-100 border-orange-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-orange-800 flex items-center gap-2">🚫 ห้ามใช้ร่วมกับ</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-orange-700">
                      <ul className="space-y-1">
                        <li>• ยากลุ่ม NSAIDs</li>
                        <li>• ยาลดกรด</li>
                        <li>• เครื่องดื่มแอลกอฮอล์</li>
                        <li>• อาหารเสริมบางชนิด</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="bg-purple-100 border-purple-200">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-purple-800 flex items-center gap-2">⛔ ห้ามใช้กับผู้ป่วย</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-purple-700">
                      <ul className="space-y-1">
                        <li>• โรคตับ</li>
                        <li>• เด็กอายุต่ำกว่า 6 ขวบ</li>
                        <li>• หญิงตั้งครรภ์</li>
                        <li>• แพ้ยาในกลุ่มเดียวกัน</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>

                <div className="mt-6 p-4 bg-red-100 rounded-lg border border-red-200">
                  <h3 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    ข้อควรระวังสำคัญ
                  </h3>
                  <ul className="text-sm text-red-700 space-y-1">
                    <li>• หากมีอาการข้างเคียงรุนแรง ให้หยุดยาและปรึกษาแพทย์ทันที</li>
                    <li>• ไม่ควรเปลี่ยนแปลงขนาดยาหรือความถี่ในการใช้ยาเอง</li>
                    <li>• เก็บยาในที่แห้ง เย็น และพ้นมือเด็ก</li>
                    <li>• ตรวจสอบวันหมดอายุก่อนใช้ยาทุกครั้ง</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">🎯 วัตถุประสงค์การเรียนรู้</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-1">📊 การวิเคราะห์สุขภาพ</h4>
                <p>เข้าใจการวิเคราะห์ค่าพื้นฐานทางสุขภาพ</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">💊 การติดตามยา</h4>
                <p>เรียนรู้การติดตามการใช้ยาอย่างปลอดภัย</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">🏥 การสื่อสาร</h4>
                <p>ฝึกวิเคราะห์และสื่อสารการใช้ยากับผู้ป่วย</p>
              </div>
            </div>
            <p className="mt-4 text-xs opacity-90">* แดชบอร์ดนี้เป็นเพียงการจำลองเพื่อการศึกษา ไม่ใช่คำแนะนำทางการแพทย์จริง</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
