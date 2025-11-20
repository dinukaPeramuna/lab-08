import React, { useState } from 'react'
import type { Plant } from './types'
import PlantList from './PlantList'
import PlantCard from './PlantCard'
import PlantForm from './PlantForm'

interface AppProps {
  plants: Plant[]
}

const App: React.FC<AppProps> = ({ plants }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Filter plants based on search input (UI-only)
  const filteredPlants = plants.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedPlant = plants.find(p => p.id === selectedId)

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Mini Nursery</h1>

      {/* Search input */}
      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Search plants..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="row">
        {/* Left column: PlantList */}
        <div className="col-md-4">
          <PlantList
            plants={filteredPlants}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        {/* Right column: PlantForm + Featured PlantCard */}
        <div className="col-md-8">
          <PlantForm />

          {/* Show PlantCard only if a plant is selected */}
          {selectedPlant && (
            <div className="mt-4">
              <PlantCard plant={selectedPlant} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
