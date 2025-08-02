"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Upload, FileUp, AlertCircle } from "lucide-react"

const UploadDataset = () => {
  const [file, setFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)

    const droppedFile = e.dataTransfer.files[0]
    validateAndSetFile(droppedFile)
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0])
    }
  }

  const validateAndSetFile = (file) => {
    setError(null)

    // Check file type
    const fileType = file.name.split(".").pop()?.toLowerCase()
    if (fileType !== "csv" && fileType !== "xlsx") {
      setError("Please upload a CSV or XLSX file")
      return
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size should be less than 10MB")
      return
    }

    setFile(file)
    // You could add a toast notification here if you have a toast system
  }

  const handleSubmit = () => {
    if (!file) {
      setError("Please select a file to upload")
      return
    }

    // Navigate to dashboard with the file as state
    navigate("/dashboard", { state: { file } })
  }

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Upload Dataset</h1>
          <p className="text-gray-600 mt-2">Upload your CSV or XLSX file to analyze and visualize your data</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <FileUp className="h-5 w-5" />
            <h2 className="text-xl font-semibold">Dataset Upload</h2>
          </div>
          <p className="text-gray-600 mt-1">Upload your dataset to generate visualizations and insights</p>
        </div>
        <div className="p-6 space-y-6">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center ${
              isDragging ? "border-blue-500 bg-blue-50" : "border-gray-200"
            } transition-colors duration-200`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="bg-blue-100 p-4 rounded-full">
                <Upload className="h-8 w-8 text-blue-500" />
              </div>
              <div>
                <p className="text-lg font-medium">{file ? file.name : "Drag and drop your file here"}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {file
                    ? `${(file.size / 1024 / 1024).toFixed(2)} MB · ${file.type}`
                    : "Supports CSV and XLSX files up to 10MB"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">or</span>
              </div>
              <label htmlFor="file-upload">
                <div className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg cursor-pointer transition-colors">
                  Browse Files
                </div>
                <input
                  id="file-upload"
                  type="file"
                  accept=".csv,.xlsx"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-md">
              <AlertCircle className="h-5 w-5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={!file}
              className={`px-6 py-2 rounded-lg font-semibold ${
                file ? "bg-blue-500 hover:bg-blue-600 text-white" : "bg-gray-200 text-gray-500 cursor-not-allowed"
              } transition-colors`}
            >
              Submit Dataset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UploadDataset

